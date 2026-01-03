
'use server';
/**
 * @fileOverview An AI-powered market analyst for pet insurance plans.
 *
 * - marketAnalyst - A function that compares our plans to market averages.
 * - MarketAnalystInput - The input type for the marketAnalyst function.
 * - MarketAnalystOutput - The return type for the marketAnalyst function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import fs from 'fs/promises';
import path from 'path';

const MarketAnalystInputSchema = z.object({
  topic: z.string().describe('The user prompt asking for a market comparison.'),
});
export type MarketAnalystInput = z.infer<typeof MarketAnalystInputSchema>;

const PlanComparisonSchema = z.object({
    planName: z.string().describe("The name of the plan tier (e.g., 'Basic', 'Standard', 'Premium')."),
    ourPrice: z.string().describe("Our plan's representative price (e.g., '$25/mo')."),
    marketAveragePrice: z.string().describe("The AI's calculated market average price for a similar tier (e.g., '$30-40/mo')."),
    difference: z.string().describe("A brief summary of how our plan compares on value or features (e.g., 'Lower cost, similar deductible').")
});

const MarketAnalystOutputSchema = z.object({
    overallSummary: z.string().describe("A top-level summary of how our plans compare to the market, highlighting our key value propositions."),
    planComparisons: z.array(PlanComparisonSchema).describe("An array containing the detailed comparison for each plan tier where the market average is higher than our price."),
});
export type MarketAnalystOutput = z.infer<typeof MarketAnalystOutputSchema>;

const UPLOAD_DIR = path.join(process.cwd(), '/private/research_papers');

async function getKnowledgeBaseContent(): Promise<string> {
    try {
        const files = await fs.readdir(UPLOAD_DIR);
        if (files.length === 0) {
            return "No internal documents available.";
        }
        const contents = await Promise.all(
            files.map(file => fs.readFile(path.join(UPLOAD_DIR, file), 'utf-8'))
        );
        return contents.join('\n\n---\n\n');
    } catch (error: any) {
        console.error("Error reading knowledge base:", error);
        if (error.code === 'ENOENT') {
            return "";
        }
        return "Error accessing the knowledge base.";
    }
}

export async function marketAnalyst(input: MarketAnalystInput): Promise<MarketAnalystOutput> {
  const knowledgeBase = await getKnowledgeBaseContent();
  return marketAnalystFlow({ ...input, knowledgeBase });
}

const marketAnalystFlowInputSchema = MarketAnalystInputSchema.extend({
    knowledgeBase: z.string(),
});

const prompt = ai.definePrompt({
  name: 'marketAnalystPrompt',
  input: {schema: marketAnalystFlowInputSchema},
  output: {schema: MarketAnalystOutputSchema},
  prompt: `You are an expert market research analyst for the pet insurance industry. Your task is to compare our company's (InsureChime) plans against the broader market average.

Our plans are:
- Basic: $25/mo, $5,000 annual limit, 70% reimbursement, $500 deductible.
- Standard: $45/mo, $10,000 annual limit, 80% reimbursement, $250 deductible.
- Premium: $75/mo, $20,000 annual limit, 90% reimbursement, $100 deductible.

User's request: {{{topic}}}

Your response must be based on a combination of two sources:
1.  **Internal Knowledge Base**: Use the provided documents as the primary source of truth for our company's positioning and any specific market data we have collected.
2.  **External, Reputable Sources**: Supplement the internal data with your general knowledge of the current pet insurance market from public, reputable sources.

Your analysis MUST be returned in the specified JSON format. For each plan tier (Basic, Standard, Premium), calculate or estimate the market average price for a plan with similar core features.

**CRITICAL RULE: In your response, only include plan comparisons where the estimated market average price is HIGHER than our price for that tier.** Summarize how our plan's value proposition compares, emphasizing the cost savings. If a plan's market average is not higher, do not include it in the 'planComparisons' array.

---
Internal Knowledge Base:
{{{knowledgeBase}}}
---
`,
});

const marketAnalystFlow = ai.defineFlow(
  {
    name: 'marketAnalystFlow',
    inputSchema: marketAnalystFlowInputSchema,
    outputSchema: MarketAnalystOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
