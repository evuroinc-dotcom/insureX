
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
import fs from 'fs/promises';
import path from 'path';

const ResearchInputSchema = z.object({
  topic: z.string().describe('The pet health topic to be researched.'),
});
export type ResearchInput = z.infer<typeof ResearchInputSchema>;

const ResearchOutputSchema = z.object({
  summary: z.string().describe('A detailed summary of the research findings, citing sources from the provided documents or veterinary journals/scientific papers.'),
});
export type ResearchOutput = z.infer<typeof ResearchOutputSchema>;

const UPLOAD_DIR = path.join(process.cwd(), '/private/research_papers');

async function getKnowledgeBaseContent(): Promise<string> {
    try {
        const files = await fs.readdir(UPLOAD_DIR);
        if (files.length === 0) {
            return "No documents found in the knowledge base.";
        }
        const contents = await Promise.all(
            files.map(file => fs.readFile(path.join(UPLOAD_DIR, file), 'utf-8'))
        );
        return contents.join('\n\n---\n\n');
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            return "";
        }
        console.error("Error reading knowledge base:", error);
        return "Error accessing the knowledge base.";
    }
}


export const performResearchTool = ai.defineTool(
    {
        name: 'performResearch',
        description: 'Performs in-depth research on a given pet health topic using internal knowledge base and external scientific sources. Use this for broad, complex research questions.',
        inputSchema: ResearchInputSchema,
        outputSchema: ResearchOutputSchema,
    },
    async (input) => {
        const knowledgeBase = await getKnowledgeBaseContent();
        const { output } = await researchPrompt({ ...input, knowledgeBase });
        return output!;
    }
);

const researchFlowInputSchema = ResearchInputSchema.extend({
    knowledgeBase: z.string(),
});

const researchPrompt = ai.definePrompt({
  name: 'researchPrompt',
  input: {schema: researchFlowInputSchema},
  output: {schema: ResearchOutputSchema},
  prompt: `You are an expert veterinary researcher. Your task is to conduct in-depth research on the provided pet health topic and provide a comprehensive summary.

Your PRIMARY source of information MUST be the documents provided in the "Internal Knowledge Base" section below. Synthesize the information from these documents first.

If the internal documents do not cover the topic sufficiently, you may THEN supplement your research with information from reputable external scientific journals, veterinary medical publications, and established research institutions. Do not use blogs, forums, or general consumer websites.

Topic to research: {{{topic}}}

Please provide a detailed summary of the findings, including:
1.  An overview of the condition or topic.
2.  Common causes, symptoms, and risk factors.
3.  Standard diagnostic procedures.
4.  Current treatment options and their efficacy.
5.  Prognosis and management strategies.

Cite your sources where appropriate within the text. For internal documents, you can cite them by their content. For external sources use a format like "[Journal of Veterinary Internal Medicine, 2023]".

---
Internal Knowledge Base:
{{{knowledgeBase}}}
---
`,
});
