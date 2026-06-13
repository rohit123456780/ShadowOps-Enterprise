"use client"

import * as React from "react"
import { Search, Zap, Shield, HelpCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { 
  Dialog, 
  DialogContent, 
} from "@/components/ui/dialog"

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  if (!mounted) {
    return (
      <div className="flex w-full max-w-md items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted-foreground">
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search Sentinel...</span>
      </div>
    )
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex w-full max-w-md items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted-foreground transition-all hover:bg-white/10 hover:border-primary/50"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search Sentinel...</span>
        <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl border-white/10 p-0 shadow-2xl">
          <div className="flex items-center border-b border-white/5 px-4 py-3">
            <Search className="mr-2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search policies, exceptions, or run commands..." 
              className="border-none bg-transparent p-0 text-lg shadow-none focus-visible:ring-0"
              autoFocus
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-4">
            <div className="mb-4">
              <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground/50">Suggestions</h3>
              <div className="space-y-1">
                <CommandItem icon={Zap} label="Analyze recent logs" shortcut="R" />
                <CommandItem icon={Shield} label="Review policy deviations" shortcut="P" />
                <CommandItem icon={HelpCircle} label="System status" shortcut="S" />
              </div>
            </div>
            <div>
              <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground/50">Recent Searches</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="rounded-md px-2 py-1.5 hover:bg-white/5 cursor-pointer">"HR policy override incidence"</div>
                <div className="rounded-md px-2 py-1.5 hover:bg-white/5 cursor-pointer">"Cross-team dependency failures Q4"</div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function CommandItem({ icon: Icon, label, shortcut }: { icon: any, label: string, shortcut: string }) {
  return (
    <div className="group flex items-center gap-3 rounded-md px-2 py-2 text-sm hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
      <Icon className="h-4 w-4" />
      <span className="flex-1">{label}</span>
      <span className="text-[10px] text-muted-foreground group-hover:text-primary-foreground/70 font-mono border border-white/10 rounded px-1">{shortcut}</span>
    </div>
  )
}
