
'use server';
/**
 * @fileOverview A simple generic AI assistant flow matching the requested logic.
 *
 * - simpleAssistant - A function that handles generic AI queries using the project's Genkit stack.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SimpleAssistantInputSchema = z.object({
  prompt: z.string().describe('The user\'s prompt or question.'),
});

const SimpleAssistantOutputSchema = z.object({
  response: z.string().describe('The generated response from the AI.'),
});

export async function simpleAssistant(input: z.infer<typeof SimpleAssistantInputSchema>) {
  return simpleAssistantFlow(input);
}

const simpleAssistantFlow = ai.defineFlow(
  {
    name: 'simpleAssistantFlow',
    inputSchema: SimpleAssistantInputSchema,
    outputSchema: SimpleAssistantOutputSchema,
  },
  async (input) => {
    const { text } = await ai.generate({
      prompt: input.prompt,
    });
    return { response: text || 'I was unable to generate a response.' };
  }
);
