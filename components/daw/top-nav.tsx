"use client"

import { 
  Settings, 
  Cpu, 
  Wifi, 
  HardDrive,
  Zap,
  Music2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { StereoVUMeter } from "./vu-meter"
import { Transport } from "./transport"
import { Timecode } from "./timecode"
import { BPMDisplay } from "./bpm-display"

interface TopNavProps {
  className?: string
}

export function TopNav({ className }: TopNavProps) {
  return (
    <div className={cn(
      "h-12 flex items-center gap-4 px-3 bg-card border-b border-border",
      className
    )}>
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded bg-[var(--cyan)]/20">
          <Music2 className="h-4 w-4 text-[var(--cyan)]" />
        </div>
        <span className="font-bold text-sm tracking-tight">
          StageSync<span className="text-[var(--cyan)]">Pro</span>
        </span>
      </div>

      <div className="w-px h-6 bg-border" />

      {/* Transport Controls */}
      <Transport />

      <div className="w-px h-6 bg-border" />

      {/* Timecode */}
      <Timecode />

      <div className="w-px h-6 bg-border" />

      {/* BPM Display */}
      <BPMDisplay />

      <div className="flex-1" />

      {/* Master Output */}
      <div className="flex items-center gap-3">
        <span className="text-[10px] text-muted-foreground uppercase">主输出</span>
        <StereoVUMeter />
      </div>

      <div className="w-px h-6 bg-border" />

      {/* Status Indicators */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Cpu className="h-3 w-3" />
          <span>12%</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <HardDrive className="h-3 w-3" />
          <span>2.4GB</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[var(--green)]">
          <Wifi className="h-3 w-3" />
          <span>在线</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[var(--cyan)]">
          <Zap className="h-3 w-3" />
          <span>48kHz</span>
        </div>
      </div>

      <div className="w-px h-6 bg-border" />

      {/* Settings */}
      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  )
}
