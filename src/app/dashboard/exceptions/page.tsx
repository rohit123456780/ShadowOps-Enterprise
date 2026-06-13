import { 
  AlertCircle, 
  Clock, 
  ArrowRight, 
  Filter, 
  Download,
  MoreVertical,
  CheckCircle2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const exceptions = [
  { id: "EXC-9921", dept: "Engineering", title: "API Rate Limit Breach", severity: "High", time: "2h ago", status: "Open" },
  { id: "EXC-9922", dept: "Human Resources", title: "Unauthorized Override", severity: "Critical", time: "4h ago", status: "Investigating" },
  { id: "EXC-9923", dept: "Finance", title: "Budget Double-Entry", severity: "Medium", time: "6h ago", status: "Resolved" },
  { id: "EXC-9924", dept: "Security", title: "SSO Bypass Attempt", severity: "Critical", time: "8h ago", status: "Open" },
  { id: "EXC-9925", dept: "Sales", title: "Discount Limit Breach", severity: "Low", time: "12h ago", status: "Closed" },
]

export default function ExceptionCenter() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Exception Center</h1>
          <p className="text-muted-foreground mt-1">Registry of all detected operational anomalies across the enterprise.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-brand-red/5 border-brand-red/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Critical Unresolved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline text-brand-red">14</div>
          </CardContent>
        </Card>
        <Card className="bg-brand-orange/5 border-brand-orange/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Resolution Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">4.2 hrs</div>
          </CardContent>
        </Card>
        <Card className="bg-brand-emerald/5 border-brand-emerald/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Auto-Mitigation Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline text-brand-emerald">82%</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-headline">Recent Anomalies</CardTitle>
            <div className="relative w-64">
              <Input placeholder="Search exceptions..." className="pl-8 h-8 bg-black/40 border-white/5" />
              <AlertCircle className="absolute left-2.5 top-2.5 h-3 w-3 text-muted-foreground" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-muted-foreground border-b border-white/5">
                <tr>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">Department</th>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Severity</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {exceptions.map((exc) => (
                  <tr key={exc.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-4 py-4 font-mono text-xs text-primary">{exc.id}</td>
                    <td className="px-4 py-4">
                      <Badge variant="outline" className="font-normal border-white/10">{exc.dept}</Badge>
                    </td>
                    <td className="px-4 py-4 font-medium">{exc.title}</td>
                    <td className="px-4 py-4">
                      <span className={cn(
                        "flex items-center gap-1.5",
                        exc.severity === 'Critical' ? 'text-brand-red' : 
                        exc.severity === 'High' ? 'text-brand-orange' : 'text-brand-blue'
                      )}>
                        <AlertCircle className="h-3 w-3" />
                        {exc.severity}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-muted-foreground text-xs">{exc.time}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        {exc.status === 'Resolved' ? <CheckCircle2 className="h-3 w-3 text-brand-emerald" /> : <Clock className="h-3 w-3 text-brand-orange" />}
                        {exc.status}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
