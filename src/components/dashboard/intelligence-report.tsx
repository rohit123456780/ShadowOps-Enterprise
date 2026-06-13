'use client';

import React from 'react';
import { EnterpriseIntelligenceOutput } from '@/ai/flows/enterprise-intelligence-flow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  AlertCircle, 
  ArrowRight, 
  User, 
  Clock, 
  BarChart3, 
  GitBranch, 
  ShieldAlert,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function IntelligenceReport({ report }: { report: EnterpriseIntelligenceOutput }) {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Executive Overview */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold font-headline text-white border-l-4 border-brand-indigo pl-4">Executive Intelligence Summary</h2>
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-6">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <p className="text-lg leading-relaxed text-muted-foreground font-medium italic">"{report.executiveSummary}"</p>
                <div className="p-4 bg-black/40 rounded-lg border border-white/5">
                  <h3 className="text-xs font-bold uppercase text-primary mb-2 tracking-widest flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Strategic Consulting Advice
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">{report.consultingAdvice}</p>
                </div>
              </div>
              <div className="bg-white/[0.02] p-6 rounded-lg border border-white/5 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-white">Digital Twin Analysis</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Current State</p>
                    <p className="text-sm text-brand-red/80 font-medium">{report.digitalTwin.currentState}</p>
                  </div>
                  <div className="h-px bg-white/5" />
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Target State</p>
                    <p className="text-sm text-brand-emerald/80 font-medium">{report.digitalTwin.idealState}</p>
                  </div>
                  <div className="pt-4 grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold font-headline text-brand-pink">{report.digitalTwin.governanceGapPercent}%</p>
                      <p className="text-[9px] uppercase font-bold text-muted-foreground">Gov Gap</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold font-headline text-brand-blue">{report.digitalTwin.efficiencyGapPercent}%</p>
                      <p className="text-[9px] uppercase font-bold text-muted-foreground">Eff Gap</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Findings Deep Dive */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold font-headline text-white border-l-4 border-brand-emerald pl-4">Key Findings & Root Causes</h2>
        <div className="grid gap-8">
          {report.findings.map((f, i) => (
            <Card key={i} className="bg-white/5 border-white/10 overflow-hidden group">
              <div className="grid lg:grid-cols-12">
                {/* Detection & Root Cause */}
                <div className="lg:col-span-4 p-6 space-y-6 border-r border-white/5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge className={cn("uppercase text-[10px] tracking-widest", f.priority === 'CRITICAL' ? 'bg-brand-red' : 'bg-primary')}>
                        {f.priority}
                      </Badge>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Conf: {Math.round(f.confidence * 100)}%</span>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{f.title}</h3>
                    <p className="text-sm text-muted-foreground italic leading-relaxed">"{f.pattern}"</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-primary mb-2 flex items-center gap-1">
                        <GitBranch className="h-3 w-3" /> Root Cause Analysis
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{f.rootCause}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-brand-pink mb-2">Governance Gap</p>
                      <p className="text-xs text-muted-foreground/80 font-mono bg-black/40 p-2 rounded border border-white/5">{f.governanceGap}</p>
                    </div>
                  </div>
                </div>

                {/* Impact & Predictive Risk */}
                <div className="lg:col-span-4 p-6 space-y-6 border-r border-white/5 bg-white/[0.01]">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-black/40 rounded border border-white/5">
                        <p className="text-[10px] font-bold uppercase text-muted-foreground">Impact Score</p>
                        <p className="text-2xl font-bold font-headline text-brand-orange">{f.impactScore}</p>
                      </div>
                      <div className="p-3 bg-black/40 rounded border border-white/5">
                        <p className="text-[10px] font-bold uppercase text-muted-foreground">Hours Lost</p>
                        <p className="text-2xl font-bold font-headline text-brand-pink">{f.hoursLostMonthly}h</p>
                      </div>
                   </div>

                   <div className="space-y-4">
                      <p className="text-[10px] font-bold uppercase text-white tracking-widest flex items-center gap-2">
                        <TrendingUp className="h-3 w-3 text-brand-red" />
                        Predictive Risk Probability
                      </p>
                      <div className="grid grid-cols-2 gap-4">
                        <RiskMetric label="Audit Failure" value={f.probabilities.auditFailure} />
                        <RiskMetric label="Security Incident" value={f.probabilities.securityIncident} />
                      </div>
                      <div className="pt-2">
                        <p className="text-[10px] font-bold uppercase text-muted-foreground mb-2 tracking-widest">Risk Horizon Outlook</p>
                        <div className="flex gap-2">
                          <HorizonBadge label="30D" status={f.riskOutlook.day30} />
                          <HorizonBadge label="60D" status={f.riskOutlook.day60} />
                          <HorizonBadge label="90D" status={f.riskOutlook.day90} />
                        </div>
                      </div>
                   </div>
                </div>

                {/* Remediation & Action */}
                <div className="lg:col-span-4 p-6 space-y-6 bg-white/[0.02]">
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold uppercase text-brand-emerald tracking-widest flex items-center gap-2">
                      <ShieldAlert className="h-3 w-3" />
                      Remediation Action
                    </p>
                    <div className="p-4 bg-brand-emerald/5 border border-brand-emerald/20 rounded-lg">
                      <p className="text-sm font-bold text-white mb-2">{f.recommendedAction}</p>
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground uppercase font-bold">
                        <span className="flex items-center gap-1"><User className="h-3 w-3" /> {f.owner}</span>
                        <span className="text-brand-emerald">Reduction: {f.riskReductionPercent}%</span>
                      </div>
                    </div>
                    <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                      <p className="text-[10px] font-bold uppercase text-muted-foreground/60 mb-1">Expected Outcome</p>
                      <p className="text-xs text-muted-foreground leading-relaxed italic">"{f.expectedOutcome}"</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function RiskMetric({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[9px] uppercase font-bold text-muted-foreground">
        <span>{label}</span>
        <span className={value > 0.7 ? 'text-brand-red' : 'text-muted-foreground'}>{Math.round(value * 100)}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <div 
          className={cn("h-full", value > 0.7 ? 'bg-brand-red' : 'bg-primary')} 
          style={{ width: `${value * 100}%` }} 
        />
      </div>
    </div>
  );
}

function HorizonBadge({ label, status }: { label: string, status: string }) {
  const colors: any = {
    LOW: 'text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20',
    MEDIUM: 'text-brand-orange bg-brand-orange/10 border-brand-orange/20',
    HIGH: 'text-brand-red bg-brand-red/10 border-brand-red/20',
    CRITICAL: 'text-white bg-brand-red border-none animate-pulse',
  };
  return (
    <div className={cn("flex-1 text-center py-1.5 rounded border text-[10px] font-bold uppercase tracking-tighter", colors[status])}>
      {label}: {status}
    </div>
  );
}
