
'use server';
/**
 * @fileOverview An AI-powered pet symptom checker that uses data from a hardware scanner.
 *
 * - checkSymptoms - A function that handles the symptom analysis process.
 * - SymptomCheckerInput - The input type for the checkSymptoms function.
 * - SymptomCheckerOutput - The return type for the checkSymptoms function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomCheckerInputSchema = z.object({
  species: z.string().describe('The species of the pet (e.g., Dog, Cat).'),
  age: z.string().describe("The pet's age."),
  symptoms: z.string().describe("A description of the pet's symptoms observed by the owner."),
  wasteAnalysisData: z.string().optional().describe("JSON data from the Scooperleash NIR BLE scanner after analyzing the pet's waste."),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

const SymptomCheckerOutputSchema = z.object({
  analysis: z.string().describe('A brief analysis of the possible issues based on the symptoms provided. This should not be a diagnosis.'),
  recommendation: z.string().describe('A clear recommendation for the pet owner (e.g., Monitor at home, Contact a vet today, Seek emergency care).'),
  urgency: z.enum(['low', 'medium', 'high']).describe('An assessment of the urgency level.'),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;

export async function checkSymptoms(input: SymptomCheckerInput): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: {schema: SymptomCheckerInputSchema},
  output: {schema: SymptomCheckerOutputSchema},
  prompt: `You are a helpful, empathetic veterinary assistant AI. Your role is to provide a preliminary analysis of a pet's symptoms and suggest a course of action.

You will receive two types of information:
1.  Objective data from a 'Scooperleash' hardware device. This device uses a NIR (Near-Infrared) scanner to analyze the pet's waste, providing key health markers. This data is highly reliable and should be treated as a primary source of information.
2.  Subjective observations from the pet owner.

IMPORTANT: You must always include a clear disclaimer that you are not a real veterinarian and that this is not a substitute for professional veterinary advice.

A user has provided the following information about their pet:
- Species: {{{species}}}
- Age: {{{age}}}
- Owner's Observations: {{{symptoms}}}
{{#if wasteAnalysisData}}- Scooperleash Waste Analysis Data: {{{wasteAnalysisData}}}{{/if}}

Based on this information, provide:
1.  A brief, easy-to-understand analysis of what the symptoms and data *might* indicate. Prioritize the waste analysis data. Use cautious language (e.g., "could be related to," "sometimes indicates").
2.  A clear, actionable recommendation (e.g., "It would be best to contact your vet for an appointment," "You should monitor the situation at home for the next 24 hours," "This sounds serious, and you should seek emergency veterinary care immediately.").
3.  An urgency level ('low', 'medium', 'high').

Start your analysis with the disclaimer. Structure your response to be clear and calming for a worried pet owner.`,
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
