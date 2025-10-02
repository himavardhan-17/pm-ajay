// Predict project delays flow.

'use server';

/**
 * @fileOverview Predicts project delays based on historical data and external factors.
 *
 * - predictProjectDelays - A function that handles the project delay prediction process.
 * - PredictProjectDelaysInput - The input type for the predictProjectDelays function.
 * - PredictProjectDelaysOutput - The return type for the predictProjectDelays function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictProjectDelaysInputSchema = z.object({
  historicalData: z.string().describe('Historical project data, including start dates, end dates, budgets, and resource allocation.'),
  externalFactors: z.string().describe('External factors that may impact the project, such as weather, economic conditions, and political instability.'),
  currentProjectStatus: z.string().describe('The current status of the project, including progress made, milestones achieved, and any issues encountered.'),
});

export type PredictProjectDelaysInput = z.infer<typeof PredictProjectDelaysInputSchema>;

const PredictProjectDelaysOutputSchema = z.object({
  predictedDelay: z.string().describe('The predicted delay in days or weeks, based on the analysis of historical data and external factors.'),
  riskFactors: z.string().describe('A list of risk factors that are contributing to the predicted delay.'),
  recommendations: z.string().describe('Recommendations for mitigating the risk factors and minimizing the delay.'),
  confidenceLevel: z.string().describe('Confidence level for the prediction, must be one of: HIGH, MEDIUM or LOW'),
});

export type PredictProjectDelaysOutput = z.infer<typeof PredictProjectDelaysOutputSchema>;

export async function predictProjectDelays(input: PredictProjectDelaysInput): Promise<PredictProjectDelaysOutput> {
  return predictProjectDelaysFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictProjectDelaysPrompt',
  input: {
    schema: PredictProjectDelaysInputSchema,
  },
  output: {
    schema: PredictProjectDelaysOutputSchema,
  },
  prompt: `You are an expert project manager with years of experience predicting project delays.

  Based on the historical project data, external factors, and current project status, predict the potential delay in the project.

  Historical Data: {{{historicalData}}}
  External Factors: {{{externalFactors}}}
  Current Project Status: {{{currentProjectStatus}}}

  Consider all available information to predict any project delays and their reasons. You must output a confidence level, which can be HIGH, MEDIUM, or LOW.
  You must make sure that your response matches the schema.
  `,
});

const predictProjectDelaysFlow = ai.defineFlow(
  {
    name: 'predictProjectDelaysFlow',
    inputSchema: PredictProjectDelaysInputSchema,
    outputSchema: PredictProjectDelaysOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
