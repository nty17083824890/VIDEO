"use client"

import { useState } from "react"
import { Piano, SlidersHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import { PianoRoll } from "./piano-roll"
import { Mixer } from "./mixer"

interface BottomPanelProps {
  className?: string
}

type TabType = "piano-roll" | "mixer"

export function BottomPanel({ className }: BottomPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>("piano-roll")

  return (
    <div className={cn("flex flex-col bg-card border-t border-border", className)}>
      {/* Tab Bar */}
      <div className="h-7 flex items-center gap-1 px-2 border-b border-border bg-muted/30">
        <button
          onClick={() => setActiveTab("piano-roll")}
          className={cn(
            "flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors",
            activeTab === "piano-roll"
              ? "bg-[var(--purple)]/20 text-[var(--purple)]"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Piano className="h-3 w-3" />
          钢琴卷帘
        </button>
        <button
          onClick={() => setActiveTab("mixer")}
          className={cn(
            "flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors",
            activeTab === "mixer"
              ? "bg-[var(--cyan)]/20 text-[var(--cyan)]"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <SlidersHorizontal className="h-3 w-3" />
          混音台
        </button>
      </div>

      {/* Panel Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === "piano-roll" && <PianoRoll className="h-full" />}
        {activeTab === "mixer" && <Mixer className="h-full" />}
      </div>
    </div>
  )
}
