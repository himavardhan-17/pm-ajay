"use server";

import {
  predictProjectDelays,
  type PredictProjectDelaysInput,
  type PredictProjectDelaysOutput,
} from "@/ai/flows/predict-project-delays";
import {
  analyzePublicSentiment,
  type AnalyzePublicSentimentInput,
  type AnalyzePublicSentimentOutput,
} from "@/ai/flows/analyze-public-sentiment";
import {
  optimizeResourceAllocation,
  type OptimizeResourceAllocationInput,
  type OptimizeResourceAllocationOutput,
} from "@/ai/flows/optimize-resource-allocation";
import {
  analyzeTenderCompetitors,
  type AnalyzeTenderCompetitorsInput,
  type AnalyzeTenderCompetitorsOutput,
} from "@/ai/flows/analyze-tender-competitors";
import {
  analyzeCulturalImpact,
  type AnalyzeCulturalImpactInput,
  type AnalyzeCulturalImpactOutput,
} from "@/ai/flows/analyze-cultural-impact";
import {
  forecastEconomicSynergy,
  type ForecastEconomicSynergyInput,
  type ForecastEconomicSynergyOutput,
} from "@/ai/flows/forecast-economic-synergy";
import {
  generateProjectStory,
  type GenerateProjectStoryInput,
  type GenerateProjectStoryOutput,
} from "@/ai/flows/story-weaver-flow";

export async function getDelayPrediction(
  data: PredictProjectDelaysInput
): Promise<PredictProjectDelaysOutput> {
  try {
    const result = await predictProjectDelays(data);
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get prediction from AI model.");
  }
}

export async function getSentimentAnalysis(
  data: AnalyzePublicSentimentInput
): Promise<AnalyzePublicSentimentOutput> {
  try {
    const result = await analyzePublicSentiment(data);
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get sentiment analysis from AI model.");
  }
}

export async function getResourceOptimization(
  data: OptimizeResourceAllocationInput
): Promise<OptimizeResourceAllocationOutput> {
  try {
    const result = await optimizeResourceAllocation(data);
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get resource optimization from AI model.");
  }
}

export async function getCompetitorAnalysis(
  data: AnalyzeTenderCompetitorsInput
): Promise<AnalyzeTenderCompetitorsOutput> {
  try {
    const result = await analyzeTenderCompetitors(data);
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get competitor analysis from AI model.");
  }
}

export async function getCulturalImpactAnalysis(
  data: AnalyzeCulturalImpactInput
): Promise<AnalyzeCulturalImpactOutput> {
  try {
    const result = await analyzeCulturalImpact(data);
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get cultural impact analysis from AI model.");
  }
}

export async function getEconomicSynergyForecast(
  data: ForecastEconomicSynergyInput
): Promise<ForecastEconomicSynergyOutput> {
  try {
    const result = await forecastEconomicSynergy(data);
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to get economic synergy forecast from AI model.");
  }
}

export async function getProjectStory(
  data: GenerateProjectStoryInput
): Promise<GenerateProjectStoryOutput> {
  try {
    const result = await generateProjectStory(data);
    return result;
  } catch (error) {
    console.error(error);
    throw new Error("Failed to generate story from AI model.");
  }
}
