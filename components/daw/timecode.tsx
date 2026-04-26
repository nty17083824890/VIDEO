"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface TimecodeProps {
  className?: string
}

export function Timecode({ className }: TimecodeProps) {
  const [time, setTime] = useState({ bars: 1, beats: 1, ticks: 0 })
  const [smpte, setSmpte] = useState({ hours: 0, minutes: 0, seconds: 0, frames: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let newTicks = prev.ticks + Math.floor(Math.random() * 50) + 10
        let newBeats = prev.beats
        let newBars = prev.bars

        if (newTicks >= 960) {
          newTicks = newTicks % 960
          newBeats++
        }
        if (newBeats > 4) {
          newBeats = 1
          newBars++
        }
        if (newBars > 999) newBars = 1

        return { bars: newBars, beats: newBeats, ticks: newTicks }
      })

      setSmpte(prev => {
        let newFrames = prev.frames + 1
        let newSeconds = prev.seconds
        let newMinutes = prev.minutes
        let newHours = prev.hours

        if (newFrames >= 30) {
          newFrames = 0
          newSeconds++
        }
        if (newSeconds >= 60) {
          newSeconds = 0
          newMinutes++
        }
        if (newMinutes >= 60) {
          newMinutes = 0
          newHours++
        }

        return { hours: newHours, minutes: newMinutes, seconds: newSeconds, frames: newFrames }
      })
    }, 33)

    return () => clearInterval(interval)
  }, [])

  const formatNumber = (n: number, digits: number) => n.toString().padStart(digits, '0')

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Bars:Beats:Ticks */}
      <div className="flex items-center">
        <div className="bg-black/50 px-2 py-1 rounded border border-border/50">
          <span className="font-mono text-sm text-[var(--cyan)] tracking-wider">
            {formatNumber(time.bars, 3)}:{formatNumber(time.beats, 1)}:{formatNumber(time.ticks, 3)}
          </span>
        </div>
        <span className="text-[9px] text-muted-foreground ml-1.5 uppercase">Bars</span>
      </div>

      {/* SMPTE */}
      <div className="flex items-center">
        <div className="bg-black/50 px-2 py-1 rounded border border-border/50">
          <span className="font-mono text-sm text-[var(--purple)] tracking-wider">
            {formatNumber(smpte.hours, 2)}:{formatNumber(smpte.minutes, 2)}:{formatNumber(smpte.seconds, 2)}:{formatNumber(smpte.frames, 2)}
          </span>
        </div>
        <span className="text-[9px] text-muted-foreground ml-1.5 uppercase">SMPTE</span>
      </div>
    </div>
  )
}
