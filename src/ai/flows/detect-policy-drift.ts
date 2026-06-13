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
      policyStatement: z.string().describe('The relevant statement or rule from the SOP.'),
      actualPractice: z.string().describe('The observed practice from internal communications that deviates.'),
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
  prompt: `You are an expert compliance officer and policy analyst.
Your task is to compare a Standard Operating Procedure (SOP) with a set of internal communications to identify any discrepancies or instances of policy drift. Analyze how actual practices, as reflected in the communications, might deviate from the formal policy outlined in the SOP.

SOP Content:
---
{{{sopContent}}}
---

Internal Communication Content:
---
{{{communicationContent}}}
---

Identify specific policy statements from the SOP and corresponding actual practices from the communications that show deviations. For each discrepancy, provide an analysis of the deviation and assign a severity level (LOW, MEDIUM, HIGH, CRITICAL). If no significant drift is detected, set 'policyDriftDetected' to false and provide a summary.

Output your findings in a structured JSON format as described by the output schema.`,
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
