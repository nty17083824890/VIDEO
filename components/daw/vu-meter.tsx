"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface VUMeterProps {
  label?: string
  value?: number
  peak?: number
  className?: string
  vertical?: boolean
}

export function VUMeter({ 
  label = "L", 
  value = 0, 
  peak = 0, 
  className,
  vertical = true 
}: VUMeterProps) {
  const [animatedValue, setAnimatedValue] = useState(value)
  const [animatedPeak, setAnimatedPeak] = useState(peak)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedValue(Math.random() * 85 + 10)
      setAnimatedPeak(Math.min(100, animatedValue + Math.random() * 10))
    }, 100)
    return () => clearInterval(interval)
  }, [animatedValue])

  const segments = 24
  const activeSegments = Math.floor((animatedValue / 100) * segments)
  const peakSegment = Math.floor((animatedPeak / 100) * segments)

  const getSegmentColor = (index: number) => {
    const position = index / segments
    if (position > 0.85) return "bg-red-500"
    if (position > 0.7) return "bg-orange-500"
    if (position > 0.5) return "bg-yellow-500"
    return "bg-[var(--cyan)]"
  }

  if (vertical) {
    return (
      <div className={cn("flex flex-col items-center gap-1", className)}>
        <div className="flex flex-col-reverse gap-[1px] h-16">
          {Array.from({ length: segments }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "w-2 h-[2px] rounded-[1px] transition-opacity duration-75",
                i < activeSegments ? getSegmentColor(i) : "bg-muted/30",
                i === peakSegment - 1 && "opacity-100"
              )}
            />
          ))}
        </div>
        <span className="text-[9px] font-mono text-muted-foreground">{label}</span>
      </div>
    )
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="text-[9px] font-mono text-muted-foreground w-3">{label}</span>
      <div className="flex gap-[1px] h-2 flex-1">
        {Array.from({ length: segments }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "flex-1 h-full rounded-[1px] transition-opacity duration-75",
              i < activeSegments ? getSegmentColor(i) : "bg-muted/30"
            )}
          />
        ))}
      </div>
    </div>
  )
}

export function StereoVUMeter({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-1", className)}>
      <VUMeter label="L" />
      <VUMeter label="R" />
    </div>
  )
}
