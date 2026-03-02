'use server';
/**
 * @fileOverview A Genkit flow for generating AI-powered "mission briefing" summaries for projects.
 *
 * - summarizeProject - A function that generates a mission briefing for a given project.
 * - ProjectSummarizerInput - The input type for the summarizeProject function.
 * - ProjectSummarizerOutput - The return type for the summarizeProject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectSummarizerInputSchema = z.object({
  name: z.string().describe('The name of the project.'),
  description: z.string().describe('A detailed description of the project, including its goals, implementation, and outcomes.'),
  skillsUsed: z.array(z.string()).describe('A list of technical skills and tools utilized in the project.'),
  role: z.string().describe('Shivam Gawade\u0027s role and contribution to the project.'),
});
export type ProjectSummarizerInput = z.infer<typeof ProjectSummarizerInputSchema>;

const ProjectSummarizerOutputSchema = z.object({
  missionBriefing: z.string().describe('A concise, cyberpunk-styled mission briefing summary of the project.'),
});
export type ProjectSummarizerOutput = z.infer<typeof ProjectSummarizerOutputSchema>;

export async function summarizeProject(input: ProjectSummarizerInput): Promise<ProjectSummarizerOutput> {
  return projectSummarizerFlow(input);
}

const projectSummarizerPrompt = ai.definePrompt({
  name: 'projectSummarizerPrompt',
  input: {schema: ProjectSummarizerInputSchema},
  output: {schema: ProjectSummarizerOutputSchema},
  prompt: `You are a cybernetic intelligence tasked with distilling complex technical projects into concise, high-impact 'mission briefings'. Your output should be in a cyberpunk, professional, and aesthetic tone, suitable for a cutting-edge digital portfolio. Focus on the project's purpose, Shivam Gawade's contribution, and its key impact. The summary should be approximately 3-4 sentences.

Project Name: {{{name}}}
Project Description: {{{description}}}
Skills Used: {{#each skillsUsed}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Shivam Gawade's Role: {{{role}}}`,
});

const projectSummarizerFlow = ai.defineFlow(
  {
    name: 'projectSummarizerFlow',
    inputSchema: ProjectSummarizerInputSchema,
    outputSchema: ProjectSummarizerOutputSchema,
  },
  async (input) => {
    const {output} = await projectSummarizerPrompt(input);
    return output!;
  }
);
