"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { Track, TrackType } from "./track"
import { Timeline } from "./timeline"

interface TrackData {
  id: string
  name: string
  type: TrackType
  color: string
}

const initialTracks: TrackData[] = [
  { id: "1", name: "主唱音轨", type: "audio", color: "oklch(0.75 0.18 195)" },
  { id: "2", name: "吉他和弦", type: "audio", color: "oklch(0.7 0.2 145)" },
  { id: "3", name: "贝斯线条", type: "midi", color: "oklch(0.7 0.2 295)" },
  { id: "4", name: "鼓机节拍", type: "midi", color: "oklch(0.75 0.2 60)" },
  { id: "5", name: "合成器垫音", type: "midi", color: "oklch(0.75 0.18 195)" },
  { id: "6", name: "主舞台灯光", type: "dmx", color: "oklch(0.75 0.2 60)" },
  { id: "7", name: "背景激光", type: "dmx", color: "oklch(0.65 0.22 25)" },
  { id: "8", name: "追光系统", type: "dmx", color: "oklch(0.85 0.2 90)" },
  { id: "9", name: "弦乐编排", type: "midi", color: "oklch(0.7 0.2 295)" },
  { id: "10", name: "环境音效", type: "audio", color: "oklch(0.7 0.2 145)" },
]

interface TrackListProps {
  className?: string
  onSelectTrack?: (track: TrackData | null) => void
}

export function TrackList({ className, onSelectTrack }: TrackListProps) {
  const [tracks] = useState<TrackData[]>(initialTracks)
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>("3")

  const handleSelectTrack = (track: TrackData) => {
    setSelectedTrackId(track.id)
    onSelectTrack?.(track)
  }

  return (
    <div className={cn("flex flex-col bg-background", className)}>
      {/* Timeline Header */}
      <Timeline />

      {/* Track List */}
      <ScrollArea className="flex-1">
        <div className="flex flex-col">
          {tracks.map(track => (
            <Track
              key={track.id}
              id={track.id}
              name={track.name}
              type={track.type}
              color={track.color}
              isSelected={selectedTrackId === track.id}
              onSelect={() => handleSelectTrack(track)}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Add Track Button */}
      <div className="h-8 flex items-center px-2 border-t border-border bg-muted/20">
        <Button variant="ghost" size="sm" className="h-6 text-xs text-muted-foreground">
          <Plus className="h-3 w-3 mr-1" />
          添加轨道
        </Button>
      </div>
    </div>
  )
}
