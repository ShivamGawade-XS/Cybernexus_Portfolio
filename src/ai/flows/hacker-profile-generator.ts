'use server';

/**
 * @fileOverview A Genkit flow for generating a personalized 'mission objective' report
 * based on Shivam Gawade's profile and user-defined collaboration needs,
 * presented in a cyberpunk terminal style.
 *
 * - generateHackerProfile - A function that handles the generation of the hacker profile.
 * - GenerateHackerProfileInput - The input type for the generateHackerProfile function.
 * - GenerateHackerProfileOutput - The return type for the generateHackerProfile function.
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
  prompt: `/// PROTOCOL INITIATED: HACKER PROFILE GENERATOR v1.0 ///\n\n>>> ACCESSING DATASTREAM: SHIVAM GAWADE PROFILE <<<\n\nIDENTITY: Shivam Gawade\nSTATUS: Electronics \u0026 Computer Engineering Student | Founder – The Matrix Prime Tech Team \u0026 CodeHive’s Tech Community (700+ Members)\nINTERESTS: Cybersecurity, Web \u0026 AI Enthusiast\nEDUCATION: Agnel Institute of Technology and Design, Goa University (B.E. Electronics \u0026 Computer Engineering, 2024–2028, CGPA 8.4)\n\n// CORE COMPETENCIES //\n[████] COMMUNITY \u0026 LEADERSHIP: Founder of CodeHive (700+ members), The Matrix Prime Tech Team. Community Development, Management, Building, Engagement. Project \u0026 Team Management.\n[████] CYBERSECURITY: API Security Certified Associate, OWASP API Security Top 10, Authentication \u0026 Authorization (OAuth 2.0, JWT), API Testing \u0026 Vulnerability Assessment, Web Application Security.\n[████] AI \u0026 ML: Generative AI (ChatGPT, Prompt Engineering, NLP), AI Development, AI Automation, AI-powered Career Guidance Platform, International Ideathon 2026.\n[████] PROGRAMMING \u0026 WEB: C, C++, Python, HTML5, CSS, JavaScript, MySQL, PHP. Web Development (responsive web apps).\n[████] TOOLS: Git, GitHub, Microsoft VS Code, ChatGPT, Google Gemini, Perplexity, Figma, Tableau.\n[████] PROBLEM SOLVING: Analytical Thinking, Critical Thinking, Design Thinking, Strategic Thinking.\n\n// OPERATIONAL HISTORY //\n[████] Founder, CodeHive (Jan 2026 – Present): Established and leads a 700+ member tech community for knowledge sharing, collaboration, and learning.\n[████] Founder, The Matrix Prime (Dec 2025 – Present): Led student-led technical team for collaborative learning.\n[████] Intern, Lenovo (Jul 2025 – Aug 2025): Engaged in AI, Data Analytics, Web Development internships; contributed to AI career guidance, Tableau dashboards, responsive web apps.\n\n// VERIFIED CREDENTIALS //\n[████] Certifications: Blockchain, API Security Certified Associate, ChatGPT for Everyone, International Ideathon, Vista Equity Partners AI in Action, Deloitte Cyber \u0026 Technology Job Simulations.\n\n>>> MISSION PARAMETERS ACQUIRED <<<\nTARGET PROJECT AREA: {{{projectArea}}}\nCOLLABORATION PROTOCOL: {{{collaborationType}}}\n\n>>> ALIGNMENT REPORT GENERATING... [█] [█] [█] <<<\n\nBased on the provided Shivam Gawade profile and your specified mission parameters, generate a personalized "mission objective" report. This report should clearly articulate how Shivam's diverse skillset aligns with the TARGET PROJECT AREA and COLLABORATION PROTOCOL.\n\nFORMATTING REQUIREMENTS:\n- The output MUST be in a 'cyberpunk terminal style'.\n- Use distinct section headers, similar to the ones used above (e.g., '>>> MISSION OBJECTIVE /// DATA TRANSFER COMPLETE <<<').\n- Employ monospace-like text styling (via text characters) and bullet points for readability.\n- Incorporate cyberpunk-themed terminology (e.g., 'data-link established', 'system analysis complete', 'skill matrix').\n- Keep the tone professional, aesthetic, and aligned with a high-tech, slightly futuristic report.\n- The entire output should be contained within the 'missionObjective' field as a single string.\n\nBegin the report with: "/// BOOT SEQUENCE COMPLETE ///" and end with "/// END OF REPORT ///"`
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