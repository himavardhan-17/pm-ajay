'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing potential competitors for a given tender.
 * It provides insights into competitor strengths, weaknesses, and suggests a bidding strategy.
 * - analyzeTenderCompetitors - The main function to analyze tender competitors.
 * - AnalyzeTenderCompetitorsInput - The input type for the analyzeTenderCompetitors function.
 * - AnalyzeTenderCompetitorsOutput - The return type for the analyzeTenderCompetitors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTenderCompetitorsInputSchema = z.object({
  tenderDescription: z.string().describe('The full description of the tender, including scope, requirements, and location.'),
  agencySkills: z.array(z.string()).describe('A list of the core skills and specializations of our agency.'),
});
export type AnalyzeTenderCompetitorsInput = z.infer<typeof AnalyzeTenderCompetitorsInputSchema>;

const CompetitorSchema = z.object({
    name: z.string().describe("The name of the competitor agency."),
    strength: z.string().describe("The primary strength of this competitor for this specific tender."),
    weakness: z.string().describe("The primary weakness or vulnerability of this competitor."),
});

const AnalyzeTenderCompetitorsOutputSchema = z.object({
  potentialCompetitors: z.array(CompetitorSchema).describe('A list of likely competitors for this tender.'),
  biddingStrategy: z.string().describe('A recommended bidding strategy for our agency to maximize its chances of winning, highlighting how to leverage our skills against competitor weaknesses.'),
});
export type AnalyzeTenderCompetitorsOutput = z.infer<typeof AnalyzeTenderCompetitorsOutputSchema>;

export async function analyzeTenderCompetitors(input: AnalyzeTenderCompetitorsInput): Promise<AnalyzeTenderCompetitorsOutput> {
  return analyzeTenderCompetitorsFlow(input);
}

const analyzeTenderCompetitorsPrompt = ai.definePrompt({
  name: 'analyzeTenderCompetitorsPrompt',
  input: {schema: AnalyzeTenderCompetitorsInputSchema},
  output: {schema: AnalyzeTenderCompetitorsOutputSchema},
  prompt: `You are an expert government contract analyst. Your task is to analyze a project tender and identify potential competitors for an agency.

  Your goal is to provide a competitive landscape analysis to help the agency formulate a winning bid.

  Tender Description: {{{tenderDescription}}}
  Our Agency's Skills: {{#each agencySkills}}{{{this}}}, {{/each}}

  Based on the tender details and our agency's skills, please perform the following analysis:
  1. Identify 3-4 likely competitor agencies that would also bid for this project.
  2. For each competitor, briefly outline their likely STRENGTH (e.g., local presence, specific expertise, low-cost operations) and a potential WEAKNESS (e.g., poor quality record, lack of specialized equipment, higher overhead).
  3. Formulate a concise bidding strategy for our agency. This strategy should advise on how to emphasize our strengths to counter the competitors' advantages and exploit their weaknesses.
`,
});

const analyzeTenderCompetitorsFlow = ai.defineFlow(
  {
    name: 'analyzeTenderCompetitorsFlow',
    inputSchema: AnalyzeTenderCompetitorsInputSchema,
    outputSchema: AnalyzeTenderCompetitorsOutputSchema,
  },
  async input => {
    const {output} = await analyzeTenderCompetitorsPrompt(input);
    return output!;
  }
);
