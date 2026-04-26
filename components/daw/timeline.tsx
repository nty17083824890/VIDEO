"use client"

import { cn } from "@/lib/utils"

interface TimelineProps {
  className?: string
}

export function Timeline({ className }: TimelineProps) {
  const bars = 32

  return (
    <div className={cn(
      "h-6 flex border-b border-border bg-muted/30",
      className
    )}>
      {/* Track Info Spacer */}
      <div className="w-48 shrink-0 border-r border-border/50 flex items-center px-2">
        <span className="text-[10px] text-muted-foreground">轨道</span>
      </div>
      
      {/* Volume Spacer */}
      <div className="w-24 shrink-0 border-r border-border/50 flex items-center px-2">
        <span className="text-[10px] text-muted-foreground">音量</span>
      </div>

      {/* Timeline */}
      <div className="flex-1 flex items-end relative">
        {Array.from({ length: bars }).map((_, i) => (
          <div 
            key={i}
            className="flex-1 flex flex-col items-start border-r border-border/30 h-full"
          >
            <span className="text-[9px] font-mono text-muted-foreground pl-0.5">
              {i + 1}
            </span>
            <div className="flex-1 flex w-full">
              {[1, 2, 3, 4].map((beat) => (
                <div 
                  key={beat}
                  className={cn(
                    "flex-1 border-r h-1.5 mt-auto",
                    beat === 1 ? "border-border/50" : "border-border/20"
                  )}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Playhead */}
        <div 
          className="absolute top-0 bottom-0 w-0.5 bg-[var(--cyan)] z-10"
          style={{ left: "30%" }}
        >
          <div className="absolute -top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-[var(--cyan)] rotate-45" />
        </div>

        {/* Loop Region */}
        <div 
          className="absolute top-0 bottom-0 bg-[var(--purple)]/10 border-l-2 border-r-2 border-[var(--purple)]"
          style={{ left: "20%", right: "40%" }}
        />
      </div>

      {/* Settings Spacer */}
      <div className="w-8 shrink-0 border-l border-border/50" />
    </div>
  )
}
