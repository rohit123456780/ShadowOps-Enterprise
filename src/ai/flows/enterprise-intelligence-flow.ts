'use server';
/**
 * @fileOverview The Master Enterprise Intelligence Flow.
 * coordinates 6 specialized reasoning agents: Detection, Root Cause, Impact, 
 * Predictive Risk, Remediation, and Governance Maturity.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AgentFindingSchema = z.object({
  id: z.string(),
  title: z.string(),
  pattern: z.string().describe('The identified operational pattern (e.g., "MFA enforcement is repeatedly bypassed")'),
  evidence: z.string(),
  confidence: z.number().min(0).max(1),
  
  // Root Cause Agent Output
  rootCause: z.string(),
  causalChain: z.array(z.string()),
  governanceGap: z.string(),
  
  // Impact Agent Output
  impactScore: z.number().min(0).max(100),
  hoursLostMonthly: z.number(),
  costImpactMonthly: z.number(),
  affectedDepartments: z.array(z.string()),
  
  // Predictive Risk Agent Output
  probabilities: z.object({
    auditFailure: z.number(),
    complianceFinding: z.number(),
    securityIncident: z.number(),
    operationalOutage: z.number(),
  }),
  riskOutlook: z.object({
    day30: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
    day60: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
    day90: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  }),

  // Remediation Agent Output
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']),
  recommendedAction: z.string(),
  owner: z.string(),
  expectedOutcome: z.string(),
  riskReductionPercent: z.number(),
});

const EnterpriseIntelligenceOutputSchema = z.object({
  executiveSummary: z.string(),
  governanceScores: z.object({
    health: z.number().min(0).max(100),
    compliance: z.number().min(0).max(100),
    shadowWork: z.number().min(0).max(100),
    friction: z.number().min(0).max(100),
    auditReadiness: z.number().min(0).max(100),
    maturity: z.number().min(0).max(100),
    riskExposure: z.number().min(0).max(100),
  }),
  digitalTwin: z.object({
    currentState: z.string(),
    idealState: z.string(),
    governanceGapPercent: z.number(),
    efficiencyGapPercent: z.number(),
  }),
  findings: z.array(AgentFindingSchema),
  consultingAdvice: z.string().describe('Deep strategic advice in the style of Deloitte/Accenture.'),
});

export type EnterpriseIntelligenceOutput = z.infer<typeof EnterpriseIntelligenceOutputSchema>;

const EnterpriseIntelligenceInputSchema = z.object({
  contextData: z.string().describe('Unstructured logs, policies, and communications to analyze.'),
});
export type EnterpriseIntelligenceInput = z.infer<typeof EnterpriseIntelligenceInputSchema>;

const prompt = ai.definePrompt({
  name: 'enterpriseIntelligencePrompt',
  input: {schema: EnterpriseIntelligenceInputSchema},
  output: {schema: EnterpriseIntelligenceOutputSchema},
  prompt: `You are the AI Chief Governance Officer. You are conducting a high-level strategic audit.

Analyze the provided context data as an Enterprise Intelligence Layer. You must not simply list violations; you must explain PATTERNS, CAUSES, IMPACTS, and PREDICTIONS.

Your output must follow the Deloitte/PwC/Accenture consulting style: professional, insight-driven, and actionable.

### OPERATIONAL TASKS:
1. **DETECTION**: Identify drift, friction, and security bypasses.
2. **ROOT CAUSE**: Why is this happening? (e.g., "approval workflow too slow" leading to "manual bypass").
3. **IMPACT**: Quantify lost productivity and cost.
4. **PREDICTIVE RISK**: What is the probability of an audit finding or process breakdown in 30/60/90 days?
5. **REMEDIATION**: Who owns the fix? What is the roadmap?
6. **GOVERNANCE**: Calculate the Enterprise Health and Shadow Work scores.

### DATA CONTEXT:
{{{contextData}}}

### OUTPUT REQUIREMENTS:
- Use 'Shadow Work Score' to quantify hidden manual effort (approvals, overrides, corrections).
- Generate a 'Digital Twin' comparison: Current State vs. Ideal State.
- Ensure the 'consultingAdvice' is a deep-dive executive analysis.`,
});

export async function analyzeEnterpriseIntelligence(input: EnterpriseIntelligenceInput): Promise<EnterpriseIntelligenceOutput> {
  const {output} = await prompt(input);
  if (!output) throw new Error('Failed to generate intelligence report.');
  return output;
}
