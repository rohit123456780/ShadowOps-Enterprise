import { History, Shield, CheckCircle2, User, FileText, Lock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const auditLogs = [
  { id: "LOG-001", type: "AI Recommendation", action: "Triggered Auto-Mitigation for EXC-9921", user: "Sentinel Engine", time: "10:24 AM", hash: "8f2a...1e4b" },
  { id: "LOG-002", type: "Manual Approval", action: "Manager approved policy deviation for EMEA region", user: "Sarah Chen (Admin)", time: "09:45 AM", hash: "4c11...9d2a" },
  { id: "LOG-003", type: "System Access", action: "Sentinel connected to HR Logs API", user: "System", time: "08:12 AM", hash: "9e3b...f5c1" },
  { id: "LOG-004", type: "Policy Update", action: "Uploaded New SOP v2.4", user: "John Doe (Compliance)", time: "Yesterday", hash: "1a8d...6b4e" },
]

export default function AuditVault() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3">
            <Lock className="text-brand-indigo h-8 w-8" />
            Audit Vault
          </h1>
          <p className="text-muted-foreground mt-1">Immutable ledger tracking every AI suggestion, intervention, and system change.</p>
        </div>
        <Badge className="bg-brand-emerald/20 text-brand-emerald border-brand-emerald/30 py-1 px-4">
          <Shield className="h-3 w-3 mr-2" /> 100% Verified
        </Badge>
      </div>

      <div className="grid gap-6">
        {auditLogs.map((log) => (
          <Card key={log.id} className="bg-white/5 border-white/10 hover:border-white/20 transition-all">
            <CardContent className="p-0">
              <div className="flex items-stretch">
                <div className="w-1 bg-brand-indigo rounded-l-lg opacity-50" />
                <div className="flex-1 p-6 grid md:grid-cols-4 items-center gap-6">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Entry ID</p>
                    <p className="font-mono text-xs">{log.id}</p>
                    <Badge variant="secondary" className="text-[9px] mt-1">{log.type}</Badge>
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Action Performed</p>
                    <p className="text-sm font-medium">{log.action}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User className="h-3 w-3" />
                      {log.user}
                      <span className="mx-1">•</span>
                      <History className="h-3 w-3" />
                      {log.time}
                    </div>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Integrity Hash</p>
                    <p className="font-mono text-[10px] text-muted-foreground flex items-center justify-end gap-1">
                      <Lock className="h-3 w-3" />
                      {log.hash}
                    </p>
                    <div className="mt-2 flex justify-end">
                      <Badge variant="outline" className="bg-brand-emerald/5 text-brand-emerald border-brand-emerald/20">
                        <CheckCircle2 className="h-3 w-3 mr-1" /> Verified
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}