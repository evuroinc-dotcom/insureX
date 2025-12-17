'use server';
/**
 * @fileOverview An AI-powered research agent for pet health topics.
 *
 * - performResearch - A function that performs deep research on a given topic.
 * - ResearchInput - The input type for the performResearch function.
 * - ResearchOutput - The return type for the performResearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResearchInputSchema = z.object({
  topic: z.string().describe('The pet health topic to be researched.'),
});
export type ResearchInput = z.infer<typeof ResearchInputSchema>;

const ResearchOutputSchema = z.object({
  summary: z.string().describe('A detailed summary of the research findings, citing sources from veterinary journals or scientific papers.'),
});
export type ResearchOutput = z.infer<typeof ResearchOutputSchema>;

export async function performResearch(input: ResearchInput): Promise<ResearchOutput> {
  return researchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'researchPrompt',
  input: {schema: ResearchInputSchema},
  output: {schema: ResearchOutputSchema},
  prompt: `You are an expert veterinary researcher. Your task is to conduct in-depth research on the provided pet health topic and provide a comprehensive summary.

Your research must be based on information from reputable scientific journals, veterinary medical publications, and established research institutions. Do not use blogs, forums, or general consumer websites as primary sources.

Topic to research: {{{topic}}}

Please provide a detailed summary of the findings, including:
1.  An overview of the condition or topic.
2.  Common causes, symptoms, and risk factors.
3.  Standard diagnostic procedures.
4.  Current treatment options and their efficacy.
5.  Prognosis and management strategies.

Cite your sources where appropriate within the text (e.g., "[Journal of Veterinary Internal Medicine, 2023]").`,
});

const researchFlow = ai.defineFlow(
  {
    name: 'researchFlow',
    inputSchema: ResearchInputSchema,
    outputSchema: ResearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
