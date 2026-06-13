import { Zap, CheckCircle, Clock, ShieldCheck, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const actions = [
  { id: "ACT-001", type: "Auto-Mitigation", target: "EXC-9921", action: "IP Rate Limit Adjusted", time: "12m ago", status: "Completed" },
  { id: "ACT-002", type: "Policy Enforcement", target: "SOP-V4", action: "Biometric Auth Forced", time: "1h ago", status: "Completed" },
  { id: "ACT-003", type: "System Lockdown", target: "DB-Access", action: "Revoked Temporary Credentials", time: "3h ago", status: "Pending Approval" },
  { id: "ACT-004", type: "Alert Suppression", target: "NET-22", action: "Filtered False Positive Burst", time: "Yesterday", status: "Completed" },
]

export default function ResolutionCenter() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3">
          <Zap className="text-brand-indigo h-8 w-8" />
          Resolution Center
        </h1>
        <p className="text-muted-foreground mt-1">Review and manage automated interventions and pending system mitigations.</p>
      </div>

      <div className="grid gap-6">
        {actions.map((action) => (
          <Card key={action.id} className="bg-white/5 border-white/10 hover:border-white/20 transition-all">
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="h-12 w-12 rounded-full bg-brand-indigo/10 flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6 text-brand-indigo" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted-foreground">{action.id}</span>
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{action.type}</Badge>
                  </div>
                  <h3 className="font-semibold">{action.action}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    Target: <span className="text-primary">{action.target}</span>
                    <span className="mx-2 text-white/10">|</span>
                    <Clock className="h-3 w-3" /> {action.time}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge className={action.status === 'Completed' ? "bg-brand-emerald/20 text-brand-emerald border-brand-emerald/30" : "bg-brand-orange/20 text-brand-orange border-brand-orange/30"}>
                  {action.status}
                </Badge>
                <Button variant="ghost" size="icon">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
