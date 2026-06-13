import { Settings, Shield, Bell, Cpu, Lock, UserCog } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export default function SystemSettings() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight flex items-center gap-3">
          <Settings className="text-muted-foreground h-8 w-8" />
          System Settings
        </h1>
        <p className="text-muted-foreground mt-1">Configure Sentinel monitoring thresholds, AI reasoning intensity, and security policies.</p>
      </div>

      <div className="grid gap-8">
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <Cpu className="h-5 w-5 text-primary" />
              Intelligence Core
            </CardTitle>
            <CardDescription>Adjust how the AI interprets operational logs and identifies friction.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Heuristic Depth</Label>
                <p className="text-sm text-muted-foreground">Perform deep structural analysis on unstructured logs.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator className="bg-white/5" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Mitigation Engine</Label>
                <p className="text-sm text-muted-foreground">Allow AI to trigger resolution actions for low-risk anomalies.</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
              <Shield className="h-5 w-5 text-brand-emerald" />
              Compliance Controls
            </CardTitle>
            <CardDescription>Define formal policy enforcement rules.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Drift Sensitivity</Label>
                <p className="text-sm text-muted-foreground">Level of tolerance for deviation between SOPs and communications.</p>
              </div>
              <Badge variant="outline">Strict</Badge>
            </div>
            <Separator className="bg-white/5" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Immutable Audit Logging</Label>
                <p className="text-sm text-muted-foreground">Cryptographically sign all system entries in the Audit Vault.</p>
              </div>
              <Switch defaultChecked disabled />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline">Reset to Defaults</Button>
          <Button className="bg-brand-indigo hover:bg-brand-indigo/90">Save Configuration</Button>
        </div>
      </div>
    </div>
  )
}
