"use client"

import { useState } from "react"
import { 
  Play, 
  Pause, 
  Square, 
  Circle, 
  SkipBack, 
  SkipForward,
  Repeat,
  Shuffle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface TransportProps {
  className?: string
}

export function Transport({ className }: TransportProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isLooping, setIsLooping] = useState(true)

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-muted-foreground hover:text-foreground"
      >
        <SkipBack className="h-3.5 w-3.5" />
      </Button>
      
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-muted-foreground hover:text-foreground"
        onClick={() => {
          setIsPlaying(false)
          setIsRecording(false)
        }}
      >
        <Square className="h-3.5 w-3.5" />
      </Button>
      
      <Button
        variant={isPlaying ? "default" : "ghost"}
        size="icon"
        className={cn(
          "h-8 w-8",
          isPlaying 
            ? "bg-[var(--cyan)] text-background hover:bg-[var(--cyan-glow)]" 
            : "text-muted-foreground hover:text-foreground"
        )}
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4 ml-0.5" />
        )}
      </Button>
      
      <Button
        variant={isRecording ? "default" : "ghost"}
        size="icon"
        className={cn(
          "h-7 w-7",
          isRecording 
            ? "bg-red-600 text-white hover:bg-red-500" 
            : "text-muted-foreground hover:text-red-500"
        )}
        onClick={() => setIsRecording(!isRecording)}
      >
        <Circle className={cn("h-3 w-3", isRecording && "fill-current animate-pulse")} />
      </Button>
      
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-muted-foreground hover:text-foreground"
      >
        <SkipForward className="h-3.5 w-3.5" />
      </Button>

      <div className="w-px h-5 bg-border mx-1" />
      
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-7 w-7",
          isLooping ? "text-[var(--cyan)]" : "text-muted-foreground hover:text-foreground"
        )}
        onClick={() => setIsLooping(!isLooping)}
      >
        <Repeat className="h-3.5 w-3.5" />
      </Button>
      
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-muted-foreground hover:text-foreground"
      >
        <Shuffle className="h-3.5 w-3.5" />
      </Button>
    </div>
  )
}
