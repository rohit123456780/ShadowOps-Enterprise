"use client"

import * as React from "react"
import { 
  ShieldAlert, 
  Search,
  Zap, 
  ArrowRight,
  History,
  Info,
  Brain,
  TrendingUp,
  Target
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function DashboardPage() {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline tracking-tight text-white">Executive Command Center</h1>
          <p className="text-muted-foreground mt-2 text-lg">Active Enterprise Governance Agent presiding over all operations.</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-brand-emerald/10 border border-brand-emerald/20 rounded-full flex items-center gap-2 shadow-lg shadow-brand-emerald/10">
             <div className="h-2 w-2 rounded-full bg-brand-emerald animate-pulse" />
             <span className="text-xs font-bold text-brand-emerald uppercase tracking-tighter">Sentinel Core Online</span>
           </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white/5 border-white/10 hover:border-brand-indigo/50 transition-all group relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Brain className="h-24 w-24" />
          </div>
          <CardHeader>
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <div className="p-2 bg-brand-indigo/10 rounded-lg">
                <Brain className="h-6 w-6 text-brand-indigo" />
              </div>
              Intelligence Layer
            </CardTitle>
            <CardDescription className="text-base">
              Predictive risk modeling, root cause analysis, and impact quantification.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/intelligence">
              <Button className="w-full group bg-brand-indigo hover:bg-brand-indigo/90">
                Launch Intelligence Audit
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 hover:border-brand-pink/50 transition-all group relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Target className="h-24 w-24" />
          </div>
          <CardHeader>
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <div className="p-2 bg-brand-pink/10 rounded-lg">
                <Target className="h-6 w-6 text-brand-pink" />
              </div>
              Policy Guardian
            </CardTitle>
            <CardDescription className="text-base">
              Audit the governance gap between formal rules and actual internal practices.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/drift">
              <Button variant="outline" className="w-full group border-brand-pink/20 hover:bg-brand-pink/10 hover:text-brand-pink">
                Check Compliance Drift
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 shadow-xl lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-brand-orange" />
              Real-time Risk Posture
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RiskProgress label="Compliance Health" value={88} color="bg-brand-emerald" />
            <RiskProgress label="Shadow Work Mitigation" value={42} color="bg-brand-pink" />
            <RiskProgress label="Audit Readiness" value={76} color="bg-brand-blue" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <Card className="lg:col-span-3 bg-white/5 border-white/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline">Governance Feed</CardTitle>
                <CardDescription>Intelligence mined during the active enterprise session</CardDescription>
              </div>
              <History className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
                <Info className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <div className="space-y-2">
                <p className="text-lg font-medium text-muted-foreground">Intelligence Core Standby</p>
                <p className="text-sm text-muted-foreground/50 max-w-sm">
                  Run an audit in the Intelligence Agent or Policy Guardian to populate your executive briefing.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="font-headline text-sm uppercase tracking-widest text-muted-foreground">Sentinel Sub-Systems</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <StatusItem label="Detection Agent" status="Online" color="text-brand-emerald" />
            <StatusItem label="Root Cause Agent" status="Standby" color="text-brand-blue" />
            <StatusItem label="Impact Agent" status="Standby" color="text-brand-blue" />
            <StatusItem label="Predictive Risk Agent" status="Standby" color="text-brand-blue" />
            <StatusItem label="Remediation Agent" status="Standby" color="text-brand-blue" />
            <StatusItem label="Governance Agent" status="Online" color="text-brand-emerald" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function RiskProgress({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div className={cn("h-full transition-all duration-1000", color)} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

function StatusItem({ label, status, color }: { label: string, status: string, color: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
      <span className={cn("text-[10px] font-bold uppercase tracking-widest", color)}>{status}</span>
    </div>
  )
}
