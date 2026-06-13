'use server';
/**
 * @fileOverview A Genkit flow for detecting policy drift by comparing Standard Operating Procedures (SOPs) with internal communications.
 *
 * - detectPolicyDrift - A function that handles the policy drift detection process.
 * - DetectPolicyDriftInput - The input type for the detectPolicyDrift function.
 * - DetectPolicyDriftOutput - The return type for the detectPolicyDrift function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DetectPolicyDriftInputSchema = z.object({
  sopContent: z.string().describe('The content of the Standard Operating Procedure (SOP).'),
  communicationContent: z.string().describe('The content of relevant internal communications.'),
});
export type DetectPolicyDriftInput = z.infer<typeof DetectPolicyDriftInputSchema>;

const DetectPolicyDriftOutputSchema = z.object({
  policyDriftDetected: z.boolean().describe('True if any policy drift or discrepancies were found, false otherwise.'),
  summary: z.string().describe('A high-level summary of the findings regarding policy drift.'),
  discrepancies: z.array(
    z.object({
      policyStatement: z.string().describe('A short, paraphrased summary of the relevant SOP rule.'),
      actualPractice: z.string().describe('A short, paraphrased summary of the observed deviation.'),
      analysis: z.string().describe('An AI-generated analysis of the discrepancy and potential impact.'),
      severity: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).describe('The severity of the policy drift.'),
    })
  ).describe('A list of specific discrepancies found between the SOP and communications.'),
});
export type DetectPolicyDriftOutput = z.infer<typeof DetectPolicyDriftOutputSchema>;

export async function detectPolicyDrift(input: DetectPolicyDriftInput): Promise<DetectPolicyDriftOutput> {
  return detectPolicyDriftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectPolicyDriftPrompt',
  input: { schema: DetectPolicyDriftInputSchema },
  output: { schema: DetectPolicyDriftOutputSchema },
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
  prompt: `You are an expert compliance officer and policy analyst.
Your task is to compare a Standard Operating Procedure (SOP) with a set of internal communications to identify any discrepancies or instances of policy drift. 

CRITICAL INSTRUCTIONS:
1. Do NOT copy long quotes from the SOP or communications. 
2. Paraphrase your findings to avoid triggering recitation blocks.
3. Keep the 'policyStatement' and 'actualPractice' fields concise and original.

SOP Content:
---
{{{sopContent}}}
---

Internal Communication Content:
---
{{{communicationContent}}}
---

Identify deviations. For each discrepancy, provide an analysis and assign a severity level. If no significant drift is detected, set 'policyDriftDetected' to false.`,
});

const detectPolicyDriftFlow = ai.defineFlow(
  {
    name: 'detectPolicyDriftFlow',
    inputSchema: DetectPolicyDriftInputSchema,
    outputSchema: DetectPolicyDriftOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
