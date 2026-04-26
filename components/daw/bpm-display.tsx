"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface BPMDisplayProps {
  className?: string
  initialBpm?: number
}

export function BPMDisplay({ className, initialBpm = 120 }: BPMDisplayProps) {
  const [bpm, setBpm] = useState(initialBpm)
  const [timeSignature] = useState({ numerator: 4, denominator: 4 })

  const adjustBpm = (delta: number) => {
    setBpm(prev => Math.max(20, Math.min(999, prev + delta)))
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* BPM */}
      <div className="flex items-center gap-1">
        <div className="bg-black/50 px-2 py-0.5 rounded border border-border/50 flex items-center">
          <span className="font-mono text-xl font-bold text-[var(--orange)] tracking-wider tabular-nums">
            {bpm.toFixed(1)}
          </span>
        </div>
        <div className="flex flex-col">
          <button 
            onClick={() => adjustBpm(1)}
            className="h-3 px-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronUp className="h-2.5 w-2.5" />
          </button>
          <button 
            onClick={() => adjustBpm(-1)}
            className="h-3 px-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronDown className="h-2.5 w-2.5" />
          </button>
        </div>
        <span className="text-[9px] text-muted-foreground uppercase">BPM</span>
      </div>

      {/* Time Signature */}
      <div className="flex items-center">
        <div className="bg-black/50 px-2 py-0.5 rounded border border-border/50">
          <span className="font-mono text-sm text-muted-foreground">
            {timeSignature.numerator}/{timeSignature.denominator}
          </span>
        </div>
      </div>
    </div>
  )
}
