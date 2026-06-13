"use client"

import * as React from "react"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

const data = [
  { name: 'HR Overrides', friction: 85, color: '#EC4899' },
  { name: 'Dev Dependencies', friction: 65, color: '#3E63DD' },
  { name: 'Budget Approvals', friction: 92, color: '#EF4444' },
  { name: 'Security Review', friction: 45, color: '#3B82F6' },
  { name: 'SOP Deviations', friction: 78, color: '#F59E0B' },
  { name: 'Legacy Auth', friction: 55, color: '#10B981' },
]

export function FrictionHeatmap() {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          Operational Friction Heatmap
        </CardTitle>
        <CardDescription>Visualizing cross-departmental bottlenecks over the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full min-h-[300px]">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#888', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#888', fontSize: 12 }}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ 
                    backgroundColor: '#000', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="friction" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full bg-white/5 animate-pulse rounded-md" />
          )}
        </div>
      </CardContent>
    </Card>
  )
}
