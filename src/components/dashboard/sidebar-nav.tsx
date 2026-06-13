"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Search, 
  Activity, 
  History, 
  Settings, 
  Database,
  Layers,
  Zap
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarFooter
} from "@/components/ui/sidebar"

const mainNav = [
  { name: "Command Center", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Drift Analyzer", icon: ShieldAlert, href: "/dashboard/drift" },
  { name: "Intelligence Engine", icon: Search, href: "/dashboard/intelligence" },
  { name: "Exception Center", icon: Activity, href: "/dashboard/exceptions" },
  { name: "Workflow Map", icon: Layers, href: "/dashboard/workflow" },
]

const auditNav = [
  { name: "Resolution Center", icon: Zap, href: "/dashboard/actions" },
  { name: "Audit Vault", icon: History, href: "/dashboard/audit" },
  { name: "Asset Registry", icon: Database, href: "/dashboard/registry" },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader className="border-b border-white/5 py-4">
        <div className="flex items-center gap-2 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <ShieldAlert className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-headline font-bold tracking-tight">Sentinel</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-widest text-muted-foreground/60">Intelligence</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.name}
                  >
                    <Link href={item.href}>
                      <item.icon className={cn(
                        "h-4 w-4",
                        pathname === item.href ? "text-primary" : "text-muted-foreground"
                      )} />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-widest text-muted-foreground/60">Compliance & Audit</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {auditNav.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    tooltip={item.name}
                  >
                    <Link href={item.href}>
                      <item.icon className={cn(
                        "h-4 w-4",
                        pathname === item.href ? "text-primary" : "text-muted-foreground"
                      )} />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-white/5 p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Settings">
              <Link href="/dashboard/settings">
                <Settings className="h-4 w-4" />
                <span>System Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}