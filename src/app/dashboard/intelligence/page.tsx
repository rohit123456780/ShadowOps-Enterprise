"use client"

import * as React from "react"
import { Search, Zap, Loader2, BarChart3, TrendingUp, Info, ArrowLeft } from "lucide-react"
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
        description: "An error occurred while processing the logs. Please check your input and try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3 text-white">
          <Search className="text-primary h-8 w-8" />
          Agent Terminal
        </h1>
        <p className="text-muted-foreground mt-2">Surface hidden manual workarounds and operational friction from unstructured logs.</p>
      </div>

      {!result ? (
        <div className="space-y-6">
          <Card className="bg-white/5 border-white/10 overflow-hidden">
            <CardHeader className="bg-white/[0.02] border-b border-white/5">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                Operational Data Input
              </CardTitle>
              <CardDescription>Paste raw logs, chat excerpts, or internal process documentation</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Textarea 
                placeholder="Example: [14:02] Team bypasses auth due to latency issues... [15:30] Manual excel sheet updated for inventory reconciliation..." 
                className="min-h-[450px] bg-transparent border-none focus-visible:ring-0 font-mono text-sm p-6 resize-none"
                value={logs}
                onChange={(e) => setLogs(e.target.value)}
              />
            </CardContent>
          </Card>
          <div className="flex justify-center pt-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 px-16 h-14 text-lg font-headline font-bold shadow-lg shadow-primary/20"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? <><Loader2 className="mr-3 h-6 w-6 animate-spin" /> Mining Logs...</> : <><Zap className="mr-3 h-5 w-5 fill-current" /> Execute Discovery</>}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <Button variant="ghost" size="icon" onClick={() => setResult(null)} className="rounded-full">
                  <ArrowLeft className="h-5 w-5" />
               </Button>
               <h2 className="text-2xl font-bold font-headline text-white">Discovery Report</h2>
            </div>
            <Button variant="outline" className="border-white/10" onClick={() => setResult(null)}>New Analysis</Button>
          </div>

          <Card className="bg-brand-indigo/5 border-brand-indigo/20">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5 text-brand-indigo" />
                Intelligence Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-relaxed text-muted-foreground">{result.summary}</p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h3 className="text-xl font-bold font-headline flex items-center gap-2 text-white">
              <BarChart3 className="h-6 w-6 text-primary" />
              Critical Friction Points
            </h3>
            <div className="grid gap-6">
              {result.frictionPoints.map((point, i) => (
                <Card key={i} className="bg-white/5 border-white/10 hover:border-white/20 transition-all overflow-hidden group">
                  <div className="grid md:grid-cols-5">
                    <div className="md:col-span-3 p-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <Badge className="bg-primary/20 text-primary border-primary/30 uppercase text-[10px] tracking-widest px-2 py-0.5">
                          {point.type.replace('_', ' ')}
                        </Badge>
                        <ImpactBadge impact={point.impact} />
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {point.occurrences} Events
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{point.description}</h4>
                      <div>
                        <p className="text-xs font-bold uppercase text-muted-foreground/60 mb-2 tracking-widest">Suggested Root Causes</p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {point.suggestedCauses.map((cause, ci) => (
                            <li key={ci} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                              {cause}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {point.logSnippet && (
                      <div className="md:col-span-2 p-6 bg-white/[0.02] border-l border-white/5">
                        <p className="mb-3 text-xs font-bold text-muted-foreground/40 uppercase tracking-widest">Evidence Fragment</p>
                        <div className="bg-black/60 p-4 rounded-lg border border-white/5 font-mono text-xs leading-relaxed text-muted-foreground italic">
                          "{point.logSnippet}"
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ImpactBadge({ impact }: { impact: string }) {
  const styles: any = {
    low: "text-brand-emerald bg-brand-emerald/10 border-brand-emerald/20",
    medium: "text-brand-orange bg-brand-orange/10 border-brand-orange/20",
    high: "text-brand-red bg-brand-red/10 border-brand-red/20",
    critical: "text-white bg-brand-red border-none animate-pulse",
  }
  return (
    <Badge className={cn("text-[10px] uppercase tracking-tighter px-2 py-0.5", styles[impact.toLowerCase()] || styles.low)}>
      {impact} Impact
    </Badge>
  )
}
