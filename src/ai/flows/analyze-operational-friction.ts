'use server';
/**
 * @fileOverview A Genkit flow for analyzing unstructured operational logs to identify manual workarounds and repeated friction points.
 *
 * - analyzeOperationalFriction - A function that handles the analysis of operational logs.
 * - AnalyzeOperationalFrictionInput - The input type for the analyzeOperationalFriction function.
 * - AnalyzeOperationalFrictionOutput - The return type for the analyzeOperationalFriction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AnalyzeOperationalFrictionInputSchema = z.object({
  operationalLogs: z
    .string()
    .describe('Unstructured operational logs to be analyzed for friction.'),
});
export type AnalyzeOperationalFrictionInput = z.infer<
  typeof AnalyzeOperationalFrictionInputSchema
>;

// Output Schema
const FrictionPointSchema = z.object({
  type: z
    .enum(['manual_workaround', 'repeated_friction_point', 'inefficiency'])
    .describe('The type of operational friction identified.'),
  description: z
    .string()
    .describe(
      'A detailed description of the identified manual workaround or repeated friction point.'
    ),
  occurrences: z
    .number()
    .int()
    .min(1)
    .describe(
      'The estimated number of times this friction point or workaround occurs or is implied by the logs.'
    ),
  impact: z
    .enum(['low', 'medium', 'high', 'critical'])
    .describe('The estimated impact level of this friction point.'),
  suggestedCauses: z
    .array(z.string())
    .describe('A list of potential root causes for this friction point.'),
  logSnippet: z
    .string()
    .optional()
    .describe('A relevant snippet from the operational logs illustrating the friction point.'),
});

const AnalyzeOperationalFrictionOutputSchema = z.object({
  frictionPoints: z
    .array(FrictionPointSchema)
    .describe(
      'An array of identified manual workarounds, repeated friction points, or inefficiencies.'
    ),
  summary: z
    .string()
    .describe(
      'A brief summary of the overall operational friction found in the logs.'
    ),
});
export type AnalyzeOperationalFrictionOutput = z.infer<
  typeof AnalyzeOperationalFrictionOutputSchema
>;

// Prompt definition
const analyzeOperationalFrictionPrompt = ai.definePrompt({
  name: 'analyzeOperationalFrictionPrompt',
  input: {schema: AnalyzeOperationalFrictionInputSchema},
  output: {schema: AnalyzeOperationalFrictionOutputSchema},
  prompt: `You are an expert operations analyst working for ShadowOps Sentinel. Your task is to meticulously analyze unstructured operational logs to identify instances of manual workarounds, repeated friction points, and hidden inefficiencies within an organization's processes.

Carefully read the provided operational logs. For each identified issue, categorize it, describe it in detail, estimate its frequency and impact, and suggest potential causes. Extract relevant log snippets to support your findings where possible.

Your response MUST be a JSON object conforming to the AnalyzeOperationalFrictionOutputSchema.

Operational Logs:
{{{operationalLogs}}}`,
});

// Flow definition
const analyzeOperationalFrictionFlow = ai.defineFlow(
  {
    name: 'analyzeOperationalFrictionFlow',
    inputSchema: AnalyzeOperationalFrictionInputSchema,
    outputSchema: AnalyzeOperationalFrictionOutputSchema,
  },
  async (input) => {
    const {output} = await analyzeOperationalFrictionPrompt(input);
    if (!output) {
      throw new Error('Failed to generate analysis output.');
    }
    return output;
  }
);

// Wrapper function
export async function analyzeOperationalFriction(
  input: AnalyzeOperationalFrictionInput
): Promise<AnalyzeOperationalFrictionOutput> {
  return analyzeOperationalFrictionFlow(input);
}
