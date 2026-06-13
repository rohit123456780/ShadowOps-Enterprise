'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck, Activity, Brain, AlertTriangle, Target, Settings, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScoreItemProps {
  label: string;
  score: number;
  icon: any;
  color: string;
}

function ScoreItem({ label, score, icon: Icon, color }: ScoreItemProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={cn("p-1.5 rounded-md", color.replace('text-', 'bg-').concat('/10'))}>
            <Icon className={cn("h-4 w-4", color)} />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
        </div>
        <span className={cn("text-lg font-bold font-headline", color)}>{score}</span>
      </div>
      <Progress value={score} className="h-1" />
    </div>
  );
}

export function ExecutiveMetrics({ scores }: { scores: any }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card className="bg-white/5 border-white/10">
        <CardContent className="p-6 space-y-6">
          <ScoreItem label="Governance Health" score={scores.health} icon={ShieldCheck} color="text-brand-indigo" />
          <ScoreItem label="Policy Compliance" score={scores.compliance} icon={ShieldCheck} color="text-brand-emerald" />
        </CardContent>
      </Card>
      <Card className="bg-white/5 border-white/10">
        <CardContent className="p-6 space-y-6">
          <ScoreItem label="Shadow Work" score={scores.shadowWork} icon={Brain} color="text-brand-pink" />
          <ScoreItem label="Operational Friction" score={scores.friction} icon={Zap} color="text-brand-orange" />
        </CardContent>
      </Card>
      <Card className="bg-white/5 border-white/10">
        <CardContent className="p-6 space-y-6">
          <ScoreItem label="Audit Readiness" score={scores.auditReadiness} icon={Target} color="text-brand-blue" />
          <ScoreItem label="Process Maturity" score={scores.maturity} icon={Settings} color="text-primary" />
        </CardContent>
      </Card>
      <Card className="bg-brand-red/5 border-brand-red/20">
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-bold uppercase tracking-widest text-brand-red flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Risk Exposure Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold font-headline text-brand-red">{scores.riskExposure}</div>
          <p className="text-[10px] text-muted-foreground mt-2">Aggregated risk across all monitored enterprise channels.</p>
        </CardContent>
      </Card>
    </div>
  );
}
