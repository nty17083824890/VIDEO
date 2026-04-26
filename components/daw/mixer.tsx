"use client"

import { useState } from "react"
import { Volume2, VolumeX, Headphones } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { VUMeter } from "./vu-meter"

interface MixerChannelProps {
  name: string
  color: string
  isMaster?: boolean
}

function MixerChannel({ name, color, isMaster = false }: MixerChannelProps) {
  const [volume, setVolume] = useState([isMaster ? 90 : 75])
  const [pan, setPan] = useState([50])
  const [isMuted, setIsMuted] = useState(false)
  const [isSolo, setIsSolo] = useState(false)

  return (
    <div 
      className={cn(
        "flex flex-col items-center p-2 border-r border-border/50",
        isMaster ? "w-20 bg-muted/30" : "w-16"
      )}
    >
      {/* Channel Name */}
      <div 
        className="w-full text-center text-[10px] font-medium truncate mb-2 pb-1 border-b"
        style={{ borderBottomColor: color }}
      >
        {name}
      </div>

      {/* Pan Knob */}
      {!isMaster && (
        <div className="mb-2">
          <div className="text-[8px] text-muted-foreground text-center mb-0.5">PAN</div>
          <Slider
            value={pan}
            onValueChange={setPan}
            max={100}
            step={1}
            className="w-10"
          />
        </div>
      )}

      {/* VU Meter */}
      <div className="flex gap-0.5 mb-2">
        <VUMeter label="L" />
        <VUMeter label="R" />
      </div>

      {/* Fader */}
      <div className="flex-1 flex flex-col items-center mb-2">
        <div className="h-24 flex items-center">
          <input
            type="range"
            min="0"
            max="100"
            value={volume[0]}
            onChange={(e) => setVolume([parseInt(e.target.value)])}
            className="h-20 w-2 appearance-none bg-muted rounded cursor-pointer [writing-mode:vertical-lr] [direction:rtl]"
            style={{
              background: `linear-gradient(to top, ${color} ${volume[0]}%, var(--muted) ${volume[0]}%)`,
            }}
          />
        </div>
        <div className="text-[9px] font-mono text-muted-foreground mt-1">
          {volume[0] > 0 ? Math.round((volume[0] - 75) * 0.5) : "-∞"} dB
        </div>
      </div>

      {/* Mute / Solo */}
      {!isMaster && (
        <div className="flex gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-5 w-5",
              isMuted ? "bg-red-500/20 text-red-500" : "text-muted-foreground"
            )}
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-5 w-5",
              isSolo ? "bg-yellow-500/20 text-yellow-500" : "text-muted-foreground"
            )}
            onClick={() => setIsSolo(!isSolo)}
          >
            <Headphones className="h-3 w-3" />
          </Button>
        </div>
      )}
    </div>
  )
}

const channels = [
  { name: "主唱", color: "var(--cyan)" },
  { name: "吉他", color: "var(--green)" },
  { name: "贝斯", color: "var(--purple)" },
  { name: "鼓组", color: "var(--orange)" },
  { name: "键盘", color: "var(--yellow)" },
  { name: "合成器", color: "var(--cyan)" },
  { name: "弦乐", color: "var(--purple)" },
  { name: "人声和声", color: "var(--green)" },
]

interface MixerProps {
  className?: string
}

export function Mixer({ className }: MixerProps) {
  return (
    <div className={cn("flex bg-card overflow-x-auto", className)}>
      {channels.map((channel, i) => (
        <MixerChannel key={i} name={channel.name} color={channel.color} />
      ))}
      <MixerChannel name="MASTER" color="var(--cyan)" isMaster />
    </div>
  )
}
