"use client"

import { Button } from "@/components/ui/button"
import { Minus, Maximize2, X } from "lucide-react"

export function WindowControls() {
  const send = (action: 'minimize' | 'maximize' | 'close') => {
    if (typeof window !== 'undefined' && (window as any).electronAPI?.windowAction) {
      (window as any).electronAPI.windowAction(action)
    }
  }

  return (
    <div className="flex items-center gap-1">
      <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent/50" onClick={() => send('minimize')}>
        <Minus className="h-3 w-3" />
      </Button>
      <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-accent/50" onClick={() => send('maximize')}>
        <Maximize2 className="h-3 w-3" />
      </Button>
      <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-red-500/20" onClick={() => send('close')}>
        <X className="h-3 w-3" />
      </Button>
    </div>
  )
}


