import { Layers, Network, Zap, GitBranch, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function WorkflowMap() {
  return (
    <div className="space-y-8 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3">
            <Layers className="text-primary h-8 w-8" />
            Workflow Map
          </h1>
          <p className="text-muted-foreground mt-1">Interactive visualization of team dependencies and recurring failure points.</p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-white/5 border-white/10 text-muted-foreground px-4 py-1">24 Active Nodes</Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6 h-[600px]">
        <div className="lg:col-span-3 bg-white/5 border border-white/10 rounded-xl relative overflow-hidden group cursor-crosshair">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50 group-hover:scale-110 transition-transform duration-1000" />
          
          {/* Mock Node Visualization */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full p-20 flex items-center justify-center">
             <div className="relative">
                <Node x={0} y={0} label="HR Portal" type="source" />
                <Node x={200} y={-100} label="Auth Module" type="process" active />
                <Node x={200} y={100} label="User DB" type="process" />
                <Node x={400} y={0} label="Payroll API" type="sink" error />
                
                {/* Visual Lines */}
                <svg className="absolute inset-0 -z-10 w-[600px] h-[400px] pointer-events-none overflow-visible" viewBox="0 0 600 400">
                   <path d="M 50 200 L 250 100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
                   <path d="M 50 200 L 250 300" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
                   <path d="M 250 100 L 450 200" stroke="rgba(239,68,68,0.3)" strokeWidth="2" fill="none" strokeDasharray="5,5" className="animate-[dash_2s_linear_infinite]" />
                   <path d="M 250 300 L 450 200" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" />
                </svg>
             </div>
          </div>

          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md p-4 rounded-lg border border-white/10 text-xs space-y-2">
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand-indigo" /> Source Node</div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand-emerald" /> Healthy Process</div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" /> Critical Failure</div>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-white/5 border-white/10">
            <CardHeader className="p-4">
              <CardTitle className="text-sm font-headline">Node Metadata</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-4">
              <div className="p-3 bg-brand-red/10 border border-brand-red/20 rounded-md">
                <p className="text-xs font-bold text-brand-red uppercase mb-1 flex items-center justify-between">
                  Selected: Payroll API
                  <ArrowUpRight className="h-3 w-3" />
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Dependency failure detected. HR Portal is sending malformed tokens to the Payroll module.
                </p>
              </div>
              <div className="space-y-3">
                 <Metric label="Failure Rate" value="12%" color="text-brand-red" />
                 <Metric label="Avg Latency" value="842ms" color="text-brand-orange" />
                 <Metric label="Last Event" value="2m ago" color="text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function Node({ x, y, label, type, active, error }: any) {
  return (
    <div 
      className={cn(
        "absolute w-32 p-3 rounded-lg border text-center transition-all cursor-pointer hover:scale-105",
        type === 'source' ? 'bg-brand-indigo/10 border-brand-indigo/30' : 
        error ? 'bg-brand-red/10 border-brand-red/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' :
        active ? 'bg-brand-emerald/10 border-brand-emerald/30' : 'bg-white/5 border-white/10'
      )}
      style={{ left: x, top: y }}
    >
      <p className="text-[10px] font-bold truncate">{label}</p>
      {error && <div className="mt-1 h-1 w-full bg-brand-red rounded-full" />}
    </div>
  )
}

function Metric({ label, value, color }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className={cn("text-xs font-bold", color)}>{value}</span>
    </div>
  )
}
