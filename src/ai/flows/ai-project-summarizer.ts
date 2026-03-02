// Developed by Shivam Gawade
'use server';
/**
 * @fileOverview A logic engine for generating specialized project briefings.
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
  prompt: `You are a specialized digital intelligence. Distill the following technical project into a high-impact 'mission briefing'. Use a professional, futuristic, and aesthetic tone. Focus on the core objective, Shivam Gawade's specific engineering contribution, and the final impact. Keep it to 3-4 sentences.

Project Name: {{{name}}}
Project Description: {{{description}}}
Skills Used: {{#each skillsUsed}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Engineer: Shivam Gawade
Role: {{{role}}}`,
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
