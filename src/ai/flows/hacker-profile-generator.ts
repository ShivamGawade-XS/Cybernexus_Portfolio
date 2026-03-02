// Developed by Shivam Gawade
'use server';

/**
 * @fileOverview Profile synchronization engine.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateHackerProfileInputSchema = z.object({
  projectArea: z.string().describe('The desired project area or domain for collaboration.'),
  collaborationType: z.string().describe('The type of collaboration sought (e.g., internship, freelance project, mentorship).'),
});
export type GenerateHackerProfileInput = z.infer<typeof GenerateHackerProfileInputSchema>;

const GenerateHackerProfileOutputSchema = z.object({
  missionObjective: z.string().describe('A personalized "mission objective" report in a cyberpunk terminal style, detailing how Shivam Gawade\u0027s skillset aligns with the user\u0027s needs.'),
});
export type GenerateHackerProfileOutput = z.infer<typeof GenerateHackerProfileOutputSchema>;

export async function generateHackerProfile(input: GenerateHackerProfileInput): Promise<GenerateHackerProfileOutput> {
  return hackerProfileGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'hackerProfileGeneratorPrompt',
  input: { schema: GenerateHackerProfileInputSchema },
  output: { schema: GenerateHackerProfileOutputSchema },
  prompt: `/// PROTOCOL INITIATED: PROFILE SYNCHRONIZATION v1.0 ///\n\n>>> ACCESSING DATASET: SHIVAM GAWADE <<<\n\nIDENTITY: Shivam Gawade\nSTATUS: Electronics \u0026 Computer Engineering | Founder – CodeHive (700+ Members)\nINTERESTS: Cybersecurity, Web Architecture, Neural Systems\n\n// CORE COMPETENCIES //\n- COMMUNITY LEADERSHIP: CodeHive (700+ members)\n- CYBERSECURITY: API Security, OWASP Top 10, OAuth 2.0, Vulnerability Assessment\n- AI \u0026 ML: Generative Systems, NLP, AI Automation\n- PROGRAMMING: C++, Python, JavaScript, SQL, PHP\n\n>>> MISSION PARAMETERS ACQUIRED <<<\nTARGET DOMAIN: {{{projectArea}}}\nOPERATION TYPE: {{{collaborationType}}}\n\nAnalyze the data and generate a synchronization report. Articulate how Shivam's skillset integrates with the TARGET DOMAIN and OPERATION TYPE.\n\nFORMATTING:\n- Use a professional 'terminal style'.\n- Use headers like '>>> MISSION OBJECTIVE /// DATA TRANSFER COMPLETE <<<'.\n- Employ monospace characters and sharp bullet points.\n- Maintain a high-tech, slightly futuristic tone.\n\nBegin with: "/// BOOT SEQUENCE COMPLETE ///" and end with "/// END OF REPORT ///"`
});

const hackerProfileGeneratorFlow = ai.defineFlow(
  {
    name: 'hackerProfileGeneratorFlow',
    inputSchema: GenerateHackerProfileInputSchema,
    outputSchema: GenerateHackerProfileOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
