'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing and forecasting national economic synergy.
 * It identifies potential growth corridors and collaborative opportunities between states based on project data and economic indicators.
 * - forecastEconomicSynergy - The main function to run the analysis.
 * - ForecastEconomicSynergyInput - The input type for the function.
 * - ForecastEconomicSynergyOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ForecastEconomicSynergyInputSchema = z.object({
  focusAreas: z.array(z.string()).describe("A list of sectors or industries to focus the analysis on (e.g., 'Manufacturing', 'Agriculture', 'IT Services')."),
  regionAData: z.string().describe("Socio-economic and project outcome data for the first state or region. Include skilled labor stats, infrastructure status, and key local industries."),
  regionBData: z.string().describe("Socio-economic and project outcome data for the second state or region. Include skilled labor stats, infrastructure status, and key local industries."),
});
export type ForecastEconomicSynergyInput = z.infer<typeof ForecastEconomicSynergyInputSchema>;

const SynergyOpportunitySchema = z.object({
    title: z.string().describe("A concise title for the identified synergy opportunity (e.g., 'Agro-Tech Corridor')."),
    description: z.string().describe("A detailed explanation of the opportunity, outlining how the strengths of each region can be combined."),
    synergisticIndustries: z.array(z.string()).describe("Specific industries that would benefit most from this collaboration."),
    potentialGdpImpact: z.string().describe("An estimated potential impact on combined regional GDP (e.g., '0.5% increase over 5 years')."),
    requiredInitiatives: z.array(z.string()).describe("A list of key policy or infrastructure initiatives required to realize this opportunity (e.g., 'High-speed rail link', 'Tax incentives for joint ventures')."),
    confidenceScore: z.number().min(0).max(1).describe("A confidence score (0-1) in the viability of this forecasted synergy."),
});

const ForecastEconomicSynergyOutputSchema = z.object({
  opportunities: z.array(SynergyOpportunitySchema).describe('A list of high-potential synergistic opportunities identified.'),
  strategicSummary: z.string().describe('A high-level executive summary of the findings, highlighting the most promising path for inter-regional collaboration.'),
});
export type ForecastEconomicSynergyOutput = z.infer<typeof ForecastEconomicSynergyOutputSchema>;

export async function forecastEconomicSynergy(input: ForecastEconomicSynergyInput): Promise<ForecastEconomicSynergyOutput> {
  return forecastEconomicSynergyFlow(input);
}

const forecastEconomicSynergyPrompt = ai.definePrompt({
  name: 'forecastEconomicSynergyPrompt',
  input: {schema: ForecastEconomicSynergyInputSchema},
  output: {schema: ForecastEconomicSynergyOutputSchema},
  prompt: `You are a world-class AI economic strategist for a national government. Your mission is to identify non-obvious, high-potential synergistic growth opportunities between different regions of the country based on the provided data.

  Focus Areas for this analysis: {{{focusAreas}}}

  Data for Region A:
  {{{regionAData}}}

  Data for Region B:
  {{{regionBData}}}

  Perform the following strategic analysis:
  1.  Cross-reference the strengths and weaknesses, resource surpluses and deficits, and infrastructure capabilities of both regions.
  2.  Identify and detail concrete synergistic opportunities. This is not just about trade; it is about creating new value chains. For example, connect a region with a surplus of trained IT graduates with another region that has hardware manufacturing capabilities but lacks software talent.
  3.  For each opportunity, provide a title, a detailed description, the key industries involved, a forecasted GDP impact, and the critical initiatives (policy, infrastructure) needed to make it a reality.
  4.  Provide a confidence score for each identified opportunity based on the provided data.
  5.  Conclude with a high-level strategic summary for a top government official, recommending the most promising path forward.
  `,
});

const forecastEconomicSynergyFlow = ai.defineFlow(
  {
    name: 'forecastEconomicSynergyFlow',
    inputSchema: ForecastEconomicSynergyInputSchema,
    outputSchema: ForecastEconomicSynergyOutputSchema,
  },
  async input => {
    const {output} = await forecastEconomicSynergyPrompt(input);
    return output!;
  }
);
