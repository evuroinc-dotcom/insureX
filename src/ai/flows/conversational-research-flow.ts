
'use server';
/**
 * @fileOverview An AI-powered conversational research agent for InsureChime.
 *
 * - conversationalResearch - A function that performs research based on a conversation.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { performResearchTool } from './research-flow';
import { insurancePlans } from '@/lib/insurance-plans';

const HistorySchema = z.object({
    role: z.enum(['user', 'bot']),
    content: z.string(),
});

const ConversationalResearchInputSchema = z.object({
  question: z.string().describe('The user\'s question.'),
  breedContext: z.string().optional().describe('JSON string of the dog breed profile currently being viewed.'),
  history: z.array(HistorySchema).optional().describe('The conversation history.'),
});
export type ConversationalResearchInput = z.infer<typeof ConversationalResearchInputSchema>;

const stringifiedPlans = JSON.stringify(insurancePlans, null, 2);

const prompt = ai.definePrompt({
  name: 'conversationalResearchPrompt',
  input: { schema: ConversationalResearchInputSchema },
  tools: [performResearchTool],
  prompt: `You are an expert InsureChime assistant, specializing in both pet health and our insurance policies. Your goal is to answer user questions accurately and concisely, using the provided context and tools.

- You have access to InsureChime's official insurance plan details below. Use this as the primary source for any questions about coverage, pricing, or plan comparisons.
- If the user provides a 'Breed Context', use it as the primary source of information for breed-specific questions.
- If the question is a broad pet health topic (e.g., "treatment options for cancer"), use the 'performResearch' tool.
- For simple greetings or follow-ups, answer naturally.
- Keep your answers conversational and to the point.

InsureChime Plan Details:
---
{{{plans}}}
---

{{#if breedContext}}
Current Breed Context:
---
{{{breedContext}}}
---
{{/if}}

Answer the user's question: {{{question}}}
`,
});

const conversationalResearchFlow = ai.defineFlow(
  {
    name: 'conversationalResearchFlow',
    inputSchema: ConversationalResearchInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {

    const { stream, response } = await ai.generateStream({
        model: 'googleai/gemini-2.5-flash',
        prompt: {
            text: prompt.compile({input: {...input, plans: stringifiedPlans}}).prompt,
            history: input.history,
        },
        tools: [performResearchTool],
    });

    // Handle tool calls if any
    await response;

    let result = '';
    for await (const chunk of stream) {
        if (chunk.text) {
            result += chunk.text;
        }
    }
    return result;
  }
);


export async function conversationalResearch(input: ConversationalResearchInput): Promise<ReadableStream<string>> {
  const { stream } = await ai.generateStream({
    prompt: prompt.compile({ input: {...input, plans: stringifiedPlans} }).prompt,
    history: input.history,
    tools: [performResearchTool],
    model: 'googleai/gemini-2.5-flash',
  });

  const reader = stream.getReader();
  return new ReadableStream({
    async pull(controller) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          break;
        }
        if (value.text) {
            controller.enqueue(value.text);
        }
      }
    },
  });
}
