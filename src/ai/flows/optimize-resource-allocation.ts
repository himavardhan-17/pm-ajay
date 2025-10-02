'use server';

/**
 * @fileOverview A resource allocation optimization AI agent.
 *
 * - optimizeResourceAllocation - A function that optimizes resource allocation for a project.
 * - OptimizeResourceAllocationInput - The input type for the optimizeResourceAllocation function.
 * - OptimizeResourceAllocationOutput - The return type for the optimizeResourceAllocation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeResourceAllocationInputSchema = z.object({
  projectDescription: z.string().describe('A detailed description of the project, including its goals, tasks, and requirements.'),
  availablePersonnel: z.array(z.object({
    name: z.string().describe('The name of the personnel.'),
    skillSets: z.array(z.string()).describe('The skill sets of the personnel.'),
    location: z.string().describe('The current location of the personnel.'),
    availability: z.string().describe('The availability of the personnel (e.g., dates, hours per week).'),
  })).describe('A list of available personnel with their skill sets, location, and availability.'),
  availableMaterials: z.array(z.object({
    name: z.string().describe('The name of the material.'),
    quantity: z.number().describe('The quantity of the material available.'),
    location: z.string().describe('The location where the material is stored.'),
  })).describe('A list of available materials with their quantity and location.'),
  availableEquipment: z.array(z.object({
    name: z.string().describe('The name of the equipment.'),
    quantity: z.number().describe('The quantity of the equipment available.'),
    location: z.string().describe('The location of the equipment.'),
    availability: z.string().describe('The availability of the equipment (e.g., dates, hours per week).'),
  })).describe('A list of available equipment with their quantity, location, and availability.'),
});
export type OptimizeResourceAllocationInput = z.infer<typeof OptimizeResourceAllocationInputSchema>;

const OptimizeResourceAllocationOutputSchema = z.object({
  resourceAllocationPlan: z.string().describe('A detailed resource allocation plan, including which personnel, materials, and equipment should be allocated to each task, and the rationale behind the allocation.'),
  potentialBottlenecks: z.array(z.string()).describe('A list of potential bottlenecks in the resource allocation plan, and recommendations for how to mitigate them.'),
});
export type OptimizeResourceAllocationOutput = z.infer<typeof OptimizeResourceAllocationOutputSchema>;

export async function optimizeResourceAllocation(input: OptimizeResourceAllocationInput): Promise<OptimizeResourceAllocationOutput> {
  return optimizeResourceAllocationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeResourceAllocationPrompt',
  input: {schema: OptimizeResourceAllocationInputSchema},
  output: {schema: OptimizeResourceAllocationOutputSchema},
  prompt: `You are a resource allocation expert. Given a project description, a list of available personnel, materials, and equipment, you will generate a resource allocation plan that optimizes the use of resources and minimizes bottlenecks.

Project Description: {{{projectDescription}}}

Available Personnel:
{{#each availablePersonnel}}
- Name: {{{name}}}, Skill Sets: {{{skillSets}}}, Location: {{{location}}}, Availability: {{{availability}}}
{{/each}}

Available Materials:
{{#each availableMaterials}}
- Name: {{{name}}}, Quantity: {{{quantity}}}, Location: {{{location}}}
{{/each}}

Available Equipment:
{{#each availableEquipment}}
- Name: {{{name}}}, Quantity: {{{quantity}}}, Location: {{{location}}}, Availability: {{{availability}}}
{{/each}}

Based on the above information, generate a detailed resource allocation plan, including which personnel, materials, and equipment should be allocated to each task, and the rationale behind the allocation. Also, identify any potential bottlenecks in the resource allocation plan, and provide recommendations for how to mitigate them.`,  
});

const optimizeResourceAllocationFlow = ai.defineFlow(
  {
    name: 'optimizeResourceAllocationFlow',
    inputSchema: OptimizeResourceAllocationInputSchema,
    outputSchema: OptimizeResourceAllocationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
