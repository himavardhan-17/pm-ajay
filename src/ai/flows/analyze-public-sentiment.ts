'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing public sentiment towards the PM-AJAY project.
 *
 * It uses news articles, social media mentions, and public perception to determine overall sentiment.
 * - analyzePublicSentiment - The main function to analyze public sentiment.
 * - AnalyzePublicSentimentInput - The input type for the analyzePublicSentiment function.
 * - AnalyzePublicSentimentOutput - The return type for the analyzePublicSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePublicSentimentInputSchema = z.object({
  newsArticles: z.string().describe('A collection of news articles related to the PM-AJAY project.'),
  socialMediaMentions: z.string().describe('A collection of social media mentions related to the PM-AJAY project.'),
  publicPerceptionData: z.string().describe('Data representing public perception of the PM-AJAY project.'),
});
export type AnalyzePublicSentimentInput = z.infer<typeof AnalyzePublicSentimentInputSchema>;

const AnalyzePublicSentimentOutputSchema = z.object({
  overallSentiment: z.string().describe('The overall sentiment towards the PM-AJAY project (e.g., positive, negative, neutral).'),
  keyConcerns: z.string().describe('A summary of the key concerns or issues raised in the analyzed data.'),
  positiveFeedback: z.string().describe('A summary of the positive feedback or aspects highlighted in the analyzed data.'),
  suggestedActions: z.string().describe('Suggested actions to address concerns and improve public perception.'),
});
export type AnalyzePublicSentimentOutput = z.infer<typeof AnalyzePublicSentimentOutputSchema>;

export async function analyzePublicSentiment(input: AnalyzePublicSentimentInput): Promise<AnalyzePublicSentimentOutput> {
  return analyzePublicSentimentFlow(input);
}

const analyzePublicSentimentPrompt = ai.definePrompt({
  name: 'analyzePublicSentimentPrompt',
  input: {schema: AnalyzePublicSentimentInputSchema},
  output: {schema: AnalyzePublicSentimentOutputSchema},
  prompt: `You are an AI assistant tasked with analyzing public sentiment towards the PM-AJAY project.

  Your goal is to determine the overall sentiment, identify key concerns, highlight positive feedback, and suggest actions to improve public perception.

  Analyze the following data:

  News Articles: {{{newsArticles}}}
  Social Media Mentions: {{{socialMediaMentions}}}
  Public Perception Data: {{{publicPerceptionData}}}

  Provide a concise summary of the overall sentiment, key concerns, positive feedback, and suggested actions.
`,
});

const analyzePublicSentimentFlow = ai.defineFlow(
  {
    name: 'analyzePublicSentimentFlow',
    inputSchema: AnalyzePublicSentimentInputSchema,
    outputSchema: AnalyzePublicSentimentOutputSchema,
  },
  async input => {
    const {output} = await analyzePublicSentimentPrompt(input);
    return output!;
  }
);
