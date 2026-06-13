"use client"

import * as React from "react"
import { ShieldAlert, FileText, MessageSquare, Search, Loader2, ArrowLeft, AlertCircle, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { detectPolicyDrift, type DetectPolicyDriftOutput } from "@/ai/flows/detect-policy-drift"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

export default function PolicyDriftPage() {
  const [sop, setSop] = React.useState("")
  const [comm, setComm] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const [result, setResult] = React.useState<DetectPolicyDriftOutput | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!sop || !comm) {
      toast({
        title: "Incomplete Inputs",
        description: "Both the formal SOP and internal communications are required for a cross-reference audit.",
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
        title: "Audit Failed",
        description: "An error occurred during the comparison phase. Please verify the content length and try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3 text-white">
            <ShieldAlert className="text-brand-pink h-8 w-8" />
            Policy Guardian
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">Cross-reference formal SOPs with real-world chatter to detect silent drift.</p>
        </div>
        {result && (
          <Button variant="ghost" onClick={() => setResult(null)} className="text-muted-foreground">
             <ArrowLeft className="mr-2 h-4 w-4" /> Start New Audit
          </Button>
        )}
      </div>

      {!result ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-white/5 border-white/10">
            <CardHeader className="bg-white/[0.02] border-b border-white/5">
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground/60 flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Source Policy (SOP)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Textarea 
                placeholder="Paste the formal rule set, SOP, or compliance requirements here..." 
                className="min-h-[400px] bg-transparent border-none focus-visible:ring-0 p-6 text-sm resize-none"
                value={sop}
                onChange={(e) => setSop(e.target.value)}
              />
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10">
            <CardHeader className="bg-white/[0.02] border-b border-white/5">
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground/60 flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-brand-orange" />
                Observed Communications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Textarea 
                placeholder="Paste Slack logs, email threads, or internal team messages here..." 
                className="min-h-[400px] bg-transparent border-none focus-visible:ring-0 p-6 text-sm resize-none"
                value={comm}
                onChange={(e) => setComm(e.target.value)}
              />
            </CardContent>
          </Card>
          <div className="lg:col-span-2 flex justify-center pt-6">
            <Button 
              size="lg" 
              className="bg-brand-pink hover:bg-brand-pink/90 px-20 h-14 text-lg font-headline font-bold shadow-lg shadow-brand-pink/20"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? <><Loader2 className="mr-3 h-6 w-6 animate-spin" /> Correlating Signals...</> : <><Search className="mr-3 h-5 w-5" /> Audit Compliance</>}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3">
             <Badge variant={result.policyDriftDetected ? "destructive" : "outline"} className="px-6 py-2 text-sm font-bold uppercase tracking-widest">
                {result.policyDriftDetected ? "Drift Alert Active" : "Compliance Verified"}
             </Badge>
          </div>

          <Card className="bg-white/5 border-white/10">
            <CardHeader className="border-b border-white/5 bg-white/[0.02]">
              <CardTitle className="text-lg">Compliance Summary</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-base text-muted-foreground leading-relaxed">{result.summary}</p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-xl font-bold font-headline text-white flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-brand-pink" />
              Detected Discrepancies
            </h2>
            
            {result.discrepancies.length > 0 ? (
              <div className="grid gap-6">
                {result.discrepancies.map((d, i) => (
                  <Card key={i} className="bg-white/5 border-white/10 overflow-hidden group">
                    <div className="grid md:grid-cols-2">
                      <div className="p-6 space-y-4 border-r border-white/5">
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-[10px] uppercase tracking-widest border-primary/20 text-primary">Formal Policy Statement</Badge>
                          <SeverityBadge severity={d.severity} />
                        </div>
                        <p className="text-base font-medium italic text-white/80 border-l-2 border-primary pl-4 py-1 leading-relaxed">
                          "{d.policyStatement}"
                        </p>
                      </div>
                      <div className="p-6 space-y-4 bg-white/[0.01]">
                        <Badge variant="outline" className="text-[10px] uppercase tracking-widest border-brand-orange/20 text-brand-orange">Actual Internal Practice</Badge>
                        <p className="text-base text-muted-foreground leading-relaxed">
                          {d.actualPractice}
                        </p>
                        <div className="mt-4 p-4 bg-black/40 rounded-lg border border-white/5">
                           <p className="text-[10px] font-bold uppercase text-muted-foreground/50 mb-2 tracking-widest">AI Reasoning</p>
                           <p className="text-sm leading-relaxed italic">
                             {d.analysis}
                           </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center bg-white/5 rounded-xl border border-white/10 border-dashed">
                <CheckCircle2 className="h-16 w-16 text-brand-emerald mb-4 opacity-50" />
                <p className="text-lg font-medium text-muted-foreground">Clean Audit: No Policy Drift Detected</p>
                <p className="text-sm text-muted-foreground/60 mt-2 max-w-sm">The provided communications appear to align perfectly with the formal SOP guidelines.</p>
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
    CRITICAL: "bg-brand-red text-white border-none animate-bounce",
  }
  return (
    <Badge className={`text-[10px] uppercase tracking-widest font-bold ${colors[severity] || colors.LOW}`}>
      {severity}
    </Badge>
  )
}
