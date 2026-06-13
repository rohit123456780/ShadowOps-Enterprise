"use client"

import * as React from "react"
import { Search, Zap, Loader2, BarChart3, AlertCircle, TrendingUp, Info } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { analyzeOperationalFriction, type AnalyzeOperationalFrictionOutput } from "@/ai/flows/analyze-operational-friction"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function IntelligencePage() {
  const [logs, setLogs] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<AnalyzeOperationalFrictionOutput | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!logs) {
      toast({
        title: "No logs provided",
        description: "Please paste unstructured operational logs for analysis.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      const output = await analyzeOperationalFriction({
        operationalLogs: logs,
      })
      setResult(output)
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "An error occurred while processing the logs.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3">
          <Search className="text-primary h-8 w-8" />
          Intelligence Discovery Engine
        </h1>
        <p className="text-muted-foreground mt-1">AI-powered reasoning tool to identify hidden manual workarounds and friction patterns.</p>
      </div>

      {!result ? (
        <div className="space-y-6">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                Operational Logs Input
              </CardTitle>
              <CardDescription>Enter unstructured logs, server output, or process documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Ex: [14:32] User bypassed Auth module due to timeout... [15:10] Manual reconciliation performed for txn #992..." 
                className="min-h-[400px] bg-black/40 border-white/5 font-mono text-xs"
                value={logs}
                onChange={(e) => setLogs(e.target.value)}
              />
            </CardContent>
          </Card>
          <div className="flex justify-center">
            <Button 
              size="lg" 
              className="bg-brand-indigo hover:bg-brand-indigo/90 px-12"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Mining Intelligence...</> : <><Zap className="mr-2 h-4 w-4" /> Discover Hidden Friction</>}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-headline">Discovery Report</h2>
            <Button variant="ghost" className="text-muted-foreground" onClick={() => setResult(null)}>New Analysis</Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
             <InsightCard 
                title="Summary" 
                content={result.summary} 
                icon={Info} 
                className="md:col-span-2"
             />
             <div className="space-y-6">
                <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Friction Intensity</p>
                  <div className="flex items-end gap-2 h-24">
                    {result.frictionPoints.map((_, i) => (
                      <div 
                        key={i} 
                        className="bg-primary flex-1 rounded-t-sm" 
                        style={{ 
                          height: `${((i * 17) % 50) + 40}%`, 
                          opacity: 0.3 + (i/result.frictionPoints.length)*0.7 
                        }} 
                      />
                    ))}
                  </div>
                </div>
             </div>
          </div>

          <div className="grid gap-6">
            <h3 className="text-lg font-bold font-headline flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Identified Friction Points
            </h3>
            {result.frictionPoints.map((point, i) => (
              <Card key={i} className="bg-white/5 border-white/10 overflow-hidden">
                <CardHeader className="pb-3 border-b border-white/5">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-brand-indigo/20 text-brand-indigo border-brand-indigo/30 uppercase text-[10px]">
                      {point.type.replace('_', ' ')}
                    </Badge>
                    <div className="flex gap-4 items-center">
                       <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {point.occurrences} Occurrences
                       </span>
                       <ImpactBadge impact={point.impact} />
                    </div>
                  </div>
                  <CardTitle className="text-base mt-2">{point.description}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4 grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase text-muted-foreground mb-2">Suggested Root Causes</h4>
                    <ul className="space-y-1">
                      {point.suggestedCauses.map((cause, ci) => (
                        <li key={ci} className="text-sm flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {cause}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {point.logSnippet && (
                    <div className="bg-black p-4 rounded border border-white/5 font-mono text-[10px] text-muted-foreground">
                      <p className="mb-2 text-white/40 uppercase">Supporting Evidence</p>
                      {point.logSnippet}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function InsightCard({ title, content, icon: Icon, className }: any) {
  return (
    <Card className={cn("bg-white/5 border-white/10", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center gap-2 text-muted-foreground">
          <Icon className="h-4 w-4" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{content}</p>
      </CardContent>
    </Card>
  )
}

function ImpactBadge({ impact }: { impact: string }) {
  const styles: any = {
    low: "text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20",
    medium: "text-brand-orange bg-brand-orange/10 border-brand-orange/20",
    high: "text-brand-red bg-brand-red/10 border-brand-red/20",
    critical: "text-white bg-brand-red border-none",
  }
  return (
    <Badge className={cn("text-[10px] uppercase", styles[impact.toLowerCase()] || styles.low)}>
      {impact} Impact
    </Badge>
  )
}
