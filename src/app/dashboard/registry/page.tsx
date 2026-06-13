import { Database, Server, Globe, FileCode, Search, Filter } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const assets = [
  { name: "HR Core API", type: "Internal Service", endpoint: "api.internal/hr/v2", status: "Active", health: "98%" },
  { name: "Compliance Ledger", type: "Immutable DB", endpoint: "db.secure/compliance", status: "Active", health: "100%" },
  { name: "EMEA Sales Portal", type: "Web App", endpoint: "emea.sales.force", status: "Active", health: "94%" },
  { name: "Auth Module", type: "Microservice", endpoint: "auth.sentinel.io", status: "Maintenance", health: "82%" },
  { name: "Global SOP Repository", type: "Document Store", endpoint: "docs.ops.internal", status: "Active", health: "100%" },
]

export default function AssetRegistry() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3">
            <Database className="text-brand-pink h-8 w-8" />
            Asset Registry
          </h1>
          <p className="text-muted-foreground mt-1">Inventory of all services, APIs, and data stores monitored by ShadowOps Sentinel.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search assets..." className="pl-8 bg-white/5 border-white/10" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset) => (
          <Card key={asset.name} className="bg-white/5 border-white/10 hover:bg-white/[0.07] transition-colors">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="p-2 bg-brand-pink/10 rounded-lg">
                  <Server className="h-5 w-5 text-brand-pink" />
                </div>
                <Badge variant={asset.status === 'Active' ? "outline" : "secondary"}>{asset.status}</Badge>
              </div>
              <CardTitle className="text-lg mt-4 font-headline">{asset.name}</CardTitle>
              <CardDescription className="text-xs uppercase tracking-widest">{asset.type}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground bg-black/40 p-2 rounded border border-white/5">
                <Globe className="h-3 w-3" />
                <span className="truncate">{asset.endpoint}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">System Health</span>
                <span className={asset.health === '100%' ? "text-brand-emerald" : "text-brand-orange"}>{asset.health}</span>
              </div>
              <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                <div className="bg-brand-emerald h-full" style={{ width: asset.health }} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
