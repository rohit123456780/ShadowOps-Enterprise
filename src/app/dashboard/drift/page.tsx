"use client"

import * as React from "react"
import { ShieldAlert, FileText, MessageSquare, AlertTriangle, CheckCircle, Search, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { detectPolicyDrift, type DetectPolicyDriftOutput } from "@/ai/flows/detect-policy-drift"
import { useToast } from "@/hooks/use-toast"

export default function PolicyDriftPage() {
  const [sop, setSop] = React.useState("")
  const [comm, setComm] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<DetectPolicyDriftOutput | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!sop || !comm) {
      toast({
        title: "Missing input",
        description: "Please provide both the SOP content and internal communications.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      const output = await detectPolicyDrift({
        sopContent: sop,
        communicationContent: comm,
      })
      setResult(output)
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "An error occurred while processing the policies.",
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
          <ShieldAlert className="text-primary h-8 w-8" />
          Policy Drift Analyzer
        </h1>
        <p className="text-muted-foreground mt-1">Cross-reference formal SOPs with real-world communications to detect violations.</p>
      </div>

      {!result ? (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground/60 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                SOP Content
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Paste formal policy documentation here..." 
                className="min-h-[400px] bg-black/40 border-white/5"
                value={sop}
                onChange={(e) => setSop(e.target.value)}
              />
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground/60 flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Internal Communications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Paste Slack logs, emails, or team chat logs here..." 
                className="min-h-[400px] bg-black/40 border-white/5"
                value={comm}
                onChange={(e) => setComm(e.target.value)}
              />
            </CardContent>
          </Card>
          <div className="md:col-span-2 flex justify-center">
            <Button 
              size="lg" 
              className="px-12 py-6 text-lg font-headline font-bold"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing Drift...</> : <><Search className="mr-2 h-5 w-5" /> Execute Analysis</>}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <Badge variant={result.policyDriftDetected ? "destructive" : "outline"} className="px-4 py-1 text-sm">
              {result.policyDriftDetected ? "Critical Drift Detected" : "No Significant Drift"}
            </Badge>
            <Button variant="outline" onClick={() => setResult(null)}>Reset Analysis</Button>
          </div>

          <Card className="bg-brand-indigo/5 border-brand-indigo/20">
            <CardHeader>
              <CardTitle className="text-lg">Executive Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{result.summary}</p>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <h2 className="text-xl font-bold font-headline mt-4">Identified Discrepancies</h2>
            {result.discrepancies.length > 0 ? (
              result.discrepancies.map((d, i) => (
                <Card key={i} className="bg-white/5 border-white/10 overflow-hidden">
                  <div className="grid md:grid-cols-2">
                    <div className="p-6 border-r border-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="outline" className="text-[10px] uppercase tracking-wider">Formal Policy</Badge>
                        <SeverityBadge severity={d.severity} />
                      </div>
                      <p className="text-sm font-medium italic border-l-2 border-primary pl-4">"{d.policyStatement}"</p>
                    </div>
                    <div className="p-6 bg-white/[0.02]">
                      <Badge variant="outline" className="text-[10px] uppercase tracking-wider mb-4 border-brand-orange text-brand-orange">Actual Practice</Badge>
                      <p className="text-sm leading-relaxed mb-4">{d.actualPractice}</p>
                      <div className="bg-black/40 p-4 rounded-md border border-white/5">
                        <p className="text-xs font-semibold text-muted-foreground mb-1 uppercase">AI Analysis</p>
                        <p className="text-xs leading-relaxed">{d.analysis}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <CheckCircle className="h-12 w-12 text-brand-emerald mb-4" />
                <p>No policy discrepancies found in analyzed content.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function SeverityBadge({ severity }: { severity: string }) {
  const colors: any = {
    LOW: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
    MEDIUM: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
    HIGH: "bg-brand-red/10 text-brand-red border-brand-red/20",
    CRITICAL: "bg-brand-red text-white border-none",
  }
  return (
    <Badge className={`text-[10px] ${colors[severity] || colors.LOW}`}>
      {severity}
    </Badge>
  )
}