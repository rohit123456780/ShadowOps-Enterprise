"use client"

import * as React from "react"
import { 
  ShieldAlert, 
  Search,
  Zap, 
  ArrowRight,
  History,
  Info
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
          <h1 className="text-4xl font-bold font-headline tracking-tight text-white">Command Center</h1>
          <p className="text-muted-foreground mt-2 text-lg">Active AI Sentinel overlooking your enterprise operations.</p>
        </div>
        <div className="flex gap-2">
           <div className="px-4 py-2 bg-brand-emerald/10 border border-brand-emerald/20 rounded-full flex items-center gap-2">
             <div className="h-2 w-2 rounded-full bg-brand-emerald animate-pulse" />
             <span className="text-xs font-bold text-brand-emerald uppercase tracking-tighter">Systems Operational</span>
           </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white/5 border-white/10 hover:border-primary/50 transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Search className="h-24 w-24" />
          </div>
          <CardHeader>
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Search className="h-6 w-6 text-primary" />
              </div>
              Agent Terminal
            </CardTitle>
            <CardDescription className="text-base">
              Identify manual workarounds and friction points in unstructured operational logs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/intelligence">
              <Button className="w-full group">
                Open Terminal
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10 hover:border-brand-pink/50 transition-all group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <ShieldAlert className="h-24 w-24" />
          </div>
          <CardHeader>
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <div className="p-2 bg-brand-pink/10 rounded-lg">
                <ShieldAlert className="h-6 w-6 text-brand-pink" />
              </div>
              Policy Guardian
            </CardTitle>
            <CardDescription className="text-base">
              Detect discrepancies between formal SOPs and real-world team communications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/drift">
              <Button variant="outline" className="w-full group border-brand-pink/20 hover:bg-brand-pink/10 hover:text-brand-pink">
                Audit Compliance
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-white/5 border-white/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline">Recent Findings</CardTitle>
                <CardDescription>Intelligence mined during your current session</CardDescription>
              </div>
              <History className="h-4 w-4 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
              <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
                <Info className="h-6 w-6 text-muted-foreground/50" />
              </div>
              <div className="space-y-1">
                <p className="font-medium text-muted-foreground">No analysis results yet</p>
                <p className="text-sm text-muted-foreground/60 max-w-xs">
                  Run an analysis in the Agent Terminal or Policy Guardian to see dynamic insights here.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="font-headline">System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <StatusItem label="LLM Reasoning Engine" status="Online" color="text-brand-emerald" />
            <StatusItem label="Policy Ingestion" status="Standby" color="text-brand-blue" />
            <StatusItem label="Drift Detection" status="Standby" color="text-brand-blue" />
            <StatusItem label="Log Parsing" status="Standby" color="text-brand-blue" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatusItem({ label, status, color }: { label: string, status: string, color: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn("text-xs font-bold uppercase tracking-widest", color)}>{status}</span>
    </div>
  )
}
