'use server';

/**
 * @fileOverview This file defines a Genkit flow for transforming raw project data into an
 * engaging, multimedia story for public consumption.
 * - generateProjectStory - The main function to generate the story.
 * - GenerateProjectStoryInput - The input type for the function.
 * - GenerateProjectStoryOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';

const GenerateProjectStoryInputSchema = z.object({
  projectName: z.string().describe("The official name of the project."),
  projectStatus: z.string().describe("The current status of the project (e.g., 'On Track', 'Delayed', 'Completed')."),
  projectDescription: z.string().describe("A brief, factual description of the project."),
  communityImpact: z.string().describe("A sentence explaining the direct benefit of the project to the local community."),
});
export type GenerateProjectStoryInput = z.infer<typeof GenerateProjectStoryInputSchema>;

const GenerateProjectStoryOutputSchema = z.object({
  storyTitle: z.string().describe("A compelling title for the story."),
  narrative: z.string().describe("An engaging, easy-to-understand story about the project (2-3 short paragraphs)."),
  image: z.string().describe("A data URI of a generated image representing the story's theme. Must be in 'data:image/png;base64,<code>' format."),
  audio: z.string().describe("A data URI of the generated audio narration of the story. Must be in 'data:audio/wav;base64,<code>' format."),
});
export type GenerateProjectStoryOutput = z.infer<typeof GenerateProjectStoryOutputSchema>;

export async function generateProjectStory(input: GenerateProjectStoryInput): Promise<GenerateProjectStoryOutput> {
  return storyWeaverFlow(input);
}

// 1. Text Generation Prompt
const narrativePrompt = ai.definePrompt({
  name: 'storyNarrativePrompt',
  input: {schema: GenerateProjectStoryInputSchema},
  prompt: `You are an expert storyteller for the Government of India, tasked with making development projects understandable and engaging for the general public.

  Project Name: {{{projectName}}}
  Status: {{{projectStatus}}}
  Description: {{{projectDescription}}}
  Impact: {{{communityImpact}}}

  Based on the data above, write a short, positive, and inspiring story (2-3 paragraphs).
  - Create a compelling, human-centered title.
  - Explain the project's purpose and its positive impact in simple terms.
  - Keep the tone hopeful and focused on community benefits.
  - Do not use complex jargon or technical terms.

  Your output should be just the title and the narrative.
  `,
});

// 2. Image Generation Prompt
const imageGenerationPrompt = `A hopeful and optimistic digital art illustration representing "{{{narrative}}}". The style should be simple, colorful, and evocative of progress and community upliftment in an Indian setting. Focus on the positive human impact rather than technical details.`;


// 3. Helper function to convert PCM audio to WAV format
async function toWav(pcmData: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels: 1,
      sampleRate: 24000,
      bitDepth: 16,
    });
    const bufs: Buffer[] = [];
    writer.on('data', (chunk) => bufs.push(chunk));
    writer.on('end', () => resolve(Buffer.concat(bufs).toString('base64')));
    writer.on('error', reject);
    writer.write(pcmData);
    writer.end();
  });
}


// 4. The Main Flow
const storyWeaverFlow = ai.defineFlow(
  {
    name: 'storyWeaverFlow',
    inputSchema: GenerateProjectStoryInputSchema,
    outputSchema: GenerateProjectStoryOutputSchema,
  },
  async (input) => {
    // Step 1: Generate the narrative
    const { output: narrativeOutput } = await narrativePrompt(input);
    const [storyTitle, ...narrativeParts] = narrativeOutput!.split('\n\n');
    const narrative = narrativeParts.join('\n\n');

    // Step 2 & 3 (Run in Parallel): Generate Image and Audio
    const [imageResult, audioResult] = await Promise.all([
      // Generate Image
      ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: imageGenerationPrompt.replace('{{{narrative}}}', narrative),
      }),
      // Generate Audio
      ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: { responseModalities: ['AUDIO'] },
        prompt: narrative,
      }),
    ]);
    
    if (!imageResult.media || !audioResult.media) {
        throw new Error("Failed to generate media assets.");
    }

    // Step 4: Convert audio to WAV
    const audioBuffer = Buffer.from(
      audioResult.media.url.substring(audioResult.media.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);

    // Step 5: Assemble and return the final output
    return {
      storyTitle: storyTitle.replace('Title: ', ''),
      narrative: narrative,
      image: imageResult.media.url!,
      audio: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);
