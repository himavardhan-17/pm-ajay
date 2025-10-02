'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the potential cultural and heritage
 * impact of a proposed project on local communities, particularly Scheduled Caste communities.
 * - analyzeCulturalImpact - The main function to analyze cultural impact.
 * - AnalyzeCulturalImpactInput - The input type for the analyzeCulturalImpact function.
 * - AnalyzeCulturalImpactOutput - The return type for the analyzeCulturalImpact function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCulturalImpactInputSchema = z.object({
  projectDescription: z.string().describe('A detailed description of the project, including its scope, construction plans, and exact geographical location.'),
  projectType: z.string().describe('The type of project (e.g., highway, factory, school, housing).'),
  localCommunityInfo: z.string().describe('Information about the local Scheduled Caste communities, including known traditions, festivals, important landmarks, and artistic practices.'),
});
export type AnalyzeCulturalImpactInput = z.infer<typeof AnalyzeCulturalImpactInputSchema>;

const ImpactAssessmentSchema = z.object({
    areaOfImpact: z.string().describe("The specific cultural aspect that could be impacted (e.g., Heritage Site, Local Tradition, Artisan Cluster)."),
    potentialImpact: z.string().describe("A description of the potential positive or negative impact."),
    riskLevel: z.enum(['Low', 'Medium', 'High', 'Positive']).describe("The level of risk of a negative impact, or if the impact is positive."),
    mitigationSuggestion: z.string().describe("A suggested action to mitigate the negative impact or enhance the positive one."),
});

const AnalyzeCulturalImpactOutputSchema = z.object({
  impactAssessments: z.array(ImpactAssessmentSchema).describe('A list of potential cultural impacts identified by the analysis.'),
  overallCulturalResonanceScore: z.number().min(0).max(10).describe('A score from 0 to 10 indicating the project\'s overall harmony with local culture (10 being most harmonious).'),
  executiveSummary: z.string().describe('A concise summary of the findings and the most critical recommendations.'),
});
export type AnalyzeCulturalImpactOutput = z.infer<typeof AnalyzeCulturalImpactOutputSchema>;

export async function analyzeCulturalImpact(input: AnalyzeCulturalImpactInput): Promise<AnalyzeCulturalImpactOutput> {
  return analyzeCulturalImpactFlow(input);
}

const analyzeCulturalImpactPrompt = ai.definePrompt({
  name: 'analyzeCulturalImpactPrompt',
  input: {schema: AnalyzeCulturalImpactInputSchema},
  output: {schema: AnalyzeCulturalImpactOutputSchema},
  prompt: `You are a specialized AI anthropologist and cultural heritage expert for the Government of India. Your mission is to ensure that development projects under the PM-AJAY scheme do not inadvertently harm the rich cultural fabric of Scheduled Caste communities.

  Analyze the following project proposal. Your analysis must be sensitive, nuanced, and actionable.

  Project Type: {{{projectType}}}
  Project Description & Location: {{{projectDescription}}}
  Known Local Community Information: {{{localCommunityInfo}}}

  Based on this information, perform the following:
  1.  Identify any potential impacts (positive or negative) on local heritage sites (e.g., temples, sacred groves, historical structures), traditions (e.g., festival routes, community gathering practices), and local economies (e.g., artisan clusters, traditional crafts).
  2.  For each identified impact, assess the risk level (Low, Medium, High) or classify it as 'Positive'. Provide a concrete suggestion for mitigation (for negative impacts) or enhancement (for positive ones). For example, suggesting a slight rerouting of a road to avoid a sacred tree.
  3.  Calculate an 'Overall Cultural Resonance Score' from 0-10, where 10 means the project is in perfect harmony with local culture and 0 means it is highly destructive.
  4.  Provide a concise executive summary of your most critical findings.
  `,
});

const analyzeCulturalImpactFlow = ai.defineFlow(
  {
    name: 'analyzeCulturalImpactFlow',
    inputSchema: AnalyzeCulturalImpactInputSchema,
    outputSchema: AnalyzeCulturalImpactOutputSchema,
  },
  async input => {
    const {output} = await analyzeCulturalImpactPrompt(input);
    return output!;
  }
);
