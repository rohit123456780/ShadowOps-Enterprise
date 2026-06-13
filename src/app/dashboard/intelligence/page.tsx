"use client"

import * as React from "react"
import { Search, Zap, Loader2, Info, ArrowLeft, Brain, ShieldCheck } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { analyzeEnterpriseIntelligence, type EnterpriseIntelligenceOutput } from "@/ai/flows/enterprise-intelligence-flow"
import { ExecutiveMetrics } from "@/components/dashboard/executive-metrics"
import { IntelligenceReport } from "@/components/dashboard/intelligence-report"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function IntelligencePage() {
  const [logs, setLogs] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<EnterpriseIntelligenceOutput | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!logs) {
      toast({
        title: "No data provided",
        description: "Please provide enterprise operational data for intelligence analysis.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      const output = await analyzeEnterpriseIntelligence({
        contextData: logs,
      })
      setResult(output)
    } catch (error) {
      toast({
        title: "Intelligence Analysis Failed",
        description: "An error occurred during multi-agent orchestration. Please verify input and retry.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3 text-white">
            <Brain className="text-brand-indigo h-8 w-8" />
            Enterprise Intelligence Agent
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">Multi-agent governance reasoning engine for proactive risk remediation.</p>
        </div>
        {result && (
          <Button variant="outline" className="border-white/10" onClick={() => setResult(null)}>
            New Audit
          </Button>
        )}
      </div>

      {!result ? (
        <div className="space-y-8">
          <Card className="bg-white/5 border-white/10 overflow-hidden shadow-2xl">
            <CardHeader className="bg-white/[0.02] border-b border-white/5 p-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-brand-indigo/10 rounded-xl">
                  <ShieldCheck className="h-6 w-6 text-brand-indigo" />
                </div>
                <div>
                  <CardTitle className="text-xl font-headline">Enterprise Audit Input</CardTitle>
                  <CardDescription>Paste raw logs, internal comms, and formal SOPs for a comprehensive intelligence layer analysis.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Textarea 
                placeholder="Example: [Compliance Audit] SOP requires 2FA for all admin access. [Slack Log] Dev Team: 'The auth server is too slow, just use the bypass key for today's deployment...'" 
                className="min-h-[500px] bg-transparent border-none focus-visible:ring-0 font-mono text-sm p-8 resize-none leading-relaxed"
                value={logs}
                onChange={(e) => setLogs(e.target.value)}
              />
            </CardContent>
          </Card>
          <div className="flex flex-col items-center gap-4">
            <Button 
              size="lg" 
              className="bg-brand-indigo hover:bg-brand-indigo/90 px-20 h-16 text-xl font-headline font-bold shadow-2xl shadow-brand-indigo/20 rounded-full"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? <><Loader2 className="mr-3 h-6 w-6 animate-spin" /> Orchestrating Multi-Agent Analysis...</> : <><Zap className="mr-3 h-5 w-5 fill-current" /> Execute Intelligence Audit</>}
            </Button>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest opacity-50">Powered by ShadowOps Sentinel Governance Reasoning</p>
          </div>
        </div>
      ) : (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <ExecutiveMetrics scores={result.governanceScores} />
          <IntelligenceReport report={result} />
        </div>
      )}
    </div>
  )
}
