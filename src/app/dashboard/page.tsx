import { 
  ShieldAlert, 
  Activity, 
  Zap, 
  Target,
  ArrowUpRight,
  TrendingDown,
  Clock
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { FrictionHeatmap } from "@/components/dashboard/friction-heatmap"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Command Center</h1>
        <p className="text-muted-foreground mt-1">Real-time operational monitoring and AI-driven sentinel insights.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Active Anomalies" 
          value="42" 
          change="+12%" 
          trend="up" 
          icon={Activity} 
          color="status-critical" 
        />
        <StatCard 
          title="Policy Drift Index" 
          value="8.2" 
          change="-4%" 
          trend="down" 
          icon={ShieldAlert} 
          color="status-warning" 
        />
        <StatCard 
          title="Automated Resolutions" 
          value="1,284" 
          change="+18%" 
          trend="up" 
          icon={Zap} 
          color="status-success" 
        />
        <StatCard 
          title="Friction Score" 
          value="Critical" 
          change="Urgent" 
          trend="neutral" 
          icon={Target} 
          color="status-compliance" 
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <FrictionHeatmap />
        </div>
        <Card className="lg:col-span-3 bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="font-headline">Recent System Alerts</CardTitle>
            <CardDescription>Critical findings from the last 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <AlertItem 
                title="Cross-team Dependency Failure" 
                desc="DevOps and Infosec communication gap detected in project 'Vanguard'."
                time="2m ago"
                type="critical"
              />
              <AlertItem 
                title="SOP Policy Drift" 
                desc="Actual expense approvals bypass 'Rule 4.2' in EMEA region."
                time="45m ago"
                type="warning"
              />
              <AlertItem 
                title="Shadow Work Identified" 
                desc="Manual Excel workarounds detected for legacy inventory sync."
                time="2h ago"
                type="info"
              />
              <AlertItem 
                title="Compliance Override" 
                desc="Manager bypass detected for biometric login policy."
                time="5h ago"
                type="compliance"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({ title, value, change, trend, icon: Icon, color }: any) {
  return (
    <Card className="bg-white/5 border-white/10 overflow-hidden relative">
      <div className={`absolute top-0 left-0 w-1 h-full bg-current ${color}`} />
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{value}</div>
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
          {trend === 'up' ? <ArrowUpRight className="h-3 w-3 text-brand-emerald" /> : 
           trend === 'down' ? <TrendingDown className="h-3 w-3 text-brand-red" /> : null}
          <span className={trend === 'up' ? 'text-brand-emerald' : trend === 'down' ? 'text-brand-red' : ''}>
            {change}
          </span>
          since last interval
        </p>
      </CardContent>
    </Card>
  )
}

function AlertItem({ title, desc, time, type }: any) {
  const typeMap: any = {
    critical: { color: 'bg-brand-red', icon: ShieldAlert },
    warning: { color: 'bg-brand-orange', icon: Activity },
    info: { color: 'bg-brand-blue', icon: Zap },
    compliance: { color: 'bg-brand-pink', icon: ShieldAlert },
  }
  
  const current = typeMap[type]

  return (
    <div className="flex gap-4">
      <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${current.color} bg-opacity-20`}>
        <current.icon className={`h-4 w-4 text-opacity-100`} style={{ color: current.color.replace('bg-', '') }} />
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">{title}</p>
          <span className="text-[10px] text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {time}
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}