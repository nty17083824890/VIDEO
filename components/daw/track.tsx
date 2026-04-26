"use client"

import { useState, useMemo } from "react"
import { 
  Volume2, 
  VolumeX, 
  Headphones,
  Music,
  FileAudio,
  Lightbulb,
  Settings,
  MoreHorizontal
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import { VUMeter } from "./vu-meter"

export type TrackType = "audio" | "midi" | "dmx"

interface TrackProps {
  id: string
  name: string
  type: TrackType
  color: string
  isSelected?: boolean
  onSelect?: () => void
  className?: string
}

// 生成波形数据
function generateWaveform(segments: number) {
  return Array.from({ length: segments }, () => Math.random() * 0.8 + 0.1)
}

// 生成 MIDI 音符块
function generateMidiNotes() {
  const notes: { start: number; length: number; pitch: number }[] = []
  let position = 0
  while (position < 100) {
    const length = Math.random() * 8 + 2
    notes.push({
      start: position,
      length,
      pitch: Math.floor(Math.random() * 24) + 40,
    })
    position += length + Math.random() * 4
  }
  return notes
}

// 生成 DMX 事件
function generateDmxEvents() {
  const events: { start: number; length: number; type: number }[] = []
  let position = 0
  while (position < 100) {
    const length = Math.random() * 12 + 4
    events.push({
      start: position,
      length,
      type: Math.floor(Math.random() * 4),
    })
    position += length + Math.random() * 8
  }
  return events
}

function AudioWaveform({ color }: { color: string }) {
  const waveformData = useMemo(() => generateWaveform(120), [])
  
  return (
    <div className="flex items-center h-full gap-[1px] px-1">
      {waveformData.map((height, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm"
          style={{
            height: `${height * 100}%`,
            backgroundColor: color,
            opacity: 0.8,
          }}
        />
      ))}
    </div>
  )
}

function MidiNotes({ color }: { color: string }) {
  const notes = useMemo(() => generateMidiNotes(), [])
  
  return (
    <div className="relative h-full w-full">
      {notes.map((note, i) => (
        <div
          key={i}
          className="absolute rounded-sm"
          style={{
            left: `${note.start}%`,
            width: `${note.length}%`,
            bottom: `${((note.pitch - 40) / 24) * 100}%`,
            height: "4px",
            backgroundColor: color,
            opacity: 0.9,
          }}
        />
      ))}
    </div>
  )
}

function DmxEvents({ color }: { color: string }) {
  const events = useMemo(() => generateDmxEvents(), [])
  const typeColors = [
    "var(--orange)",
    "var(--yellow)",
    "var(--cyan)",
    "var(--purple)",
  ]
  
  return (
    <div className="relative h-full w-full flex items-end gap-[2px] px-1">
      {events.map((event, i) => (
        <div
          key={i}
          className="absolute rounded-t-sm"
          style={{
            left: `${event.start}%`,
            width: `${event.length}%`,
            height: `${Math.random() * 60 + 30}%`,
            backgroundColor: typeColors[event.type],
            opacity: 0.7,
          }}
        />
      ))}
    </div>
  )
}

export function Track({ 
  id, 
  name, 
  type, 
  color, 
  isSelected, 
  onSelect,
  className 
}: TrackProps) {
  const [isMuted, setIsMuted] = useState(false)
  const [isSolo, setIsSolo] = useState(false)
  const [volume, setVolume] = useState([75])

  const getTypeIcon = () => {
    switch (type) {
      case "audio":
        return <FileAudio className="h-3.5 w-3.5" />
      case "midi":
        return <Music className="h-3.5 w-3.5" />
      case "dmx":
        return <Lightbulb className="h-3.5 w-3.5" />
    }
  }

  const renderContent = () => {
    switch (type) {
      case "audio":
        return <AudioWaveform color={color} />
      case "midi":
        return <MidiNotes color={color} />
      case "dmx":
        return <DmxEvents color={color} />
    }
  }

  return (
    <div
      className={cn(
        "flex border-b border-border/50 h-16 cursor-pointer transition-colors",
        isSelected ? "bg-muted/30" : "hover:bg-muted/20",
        className
      )}
      onClick={onSelect}
    >
      {/* Track Info */}
      <div 
        className="w-48 shrink-0 flex items-center gap-2 px-2 border-r border-border/50"
        style={{ borderLeftColor: color, borderLeftWidth: "3px" }}
      >
        <div 
          className="p-1 rounded"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {getTypeIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="text-xs font-medium truncate">{name}</div>
          <div className="text-[10px] text-muted-foreground uppercase">{type}</div>
        </div>

        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-5 w-5",
              isMuted ? "text-red-500" : "text-muted-foreground hover:text-foreground"
            )}
            onClick={(e) => {
              e.stopPropagation()
              setIsMuted(!isMuted)
            }}
          >
            {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-5 w-5",
              isSolo ? "text-yellow-500" : "text-muted-foreground hover:text-foreground"
            )}
            onClick={(e) => {
              e.stopPropagation()
              setIsSolo(!isSolo)
            }}
          >
            <Headphones className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Volume & Meter */}
      <div className="w-24 shrink-0 flex items-center gap-2 px-2 border-r border-border/50">
        <Slider
          value={volume}
          onValueChange={setVolume}
          max={100}
          step={1}
          className="w-12"
        />
        <VUMeter label="" vertical className="h-10" />
      </div>

      {/* Content Area */}
      <div className={cn(
        "flex-1 relative overflow-hidden",
        isMuted && "opacity-40"
      )}>
        {renderContent()}
        
        {/* Playhead */}
        <div 
          className="absolute top-0 bottom-0 w-px bg-white/80 shadow-lg pointer-events-none"
          style={{ left: "30%" }}
        />
      </div>

      {/* Track Settings */}
      <div className="w-8 shrink-0 flex flex-col items-center justify-center gap-1 border-l border-border/50">
        <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground">
          <Settings className="h-3 w-3" />
        </Button>
        <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground">
          <MoreHorizontal className="h-3 w-3" />
        </Button>
      </div>
    </div>
  )
}
