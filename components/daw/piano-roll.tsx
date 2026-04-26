"use client"

import { useMemo } from "react"
import { cn } from "@/lib/utils"

interface PianoRollProps {
  className?: string
}

const notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
const octaves = [3, 4, 5]

function generateNotes() {
  const midiNotes: { start: number; length: number; note: number; velocity: number }[] = []
  let position = 0
  while (position < 100) {
    const length = Math.random() * 6 + 1
    midiNotes.push({
      start: position,
      length,
      note: Math.floor(Math.random() * 36), // 3 octaves
      velocity: Math.random() * 0.5 + 0.5,
    })
    position += Math.random() * 2 + 0.5
  }
  return midiNotes
}

export function PianoRoll({ className }: PianoRollProps) {
  const midiNotes = useMemo(() => generateNotes(), [])
  const totalKeys = notes.length * octaves.length

  return (
    <div className={cn("flex h-full bg-card", className)}>
      {/* Piano Keys */}
      <div className="w-12 shrink-0 flex flex-col-reverse border-r border-border">
        {octaves.map(octave => (
          notes.map((note, i) => {
            const isBlack = note.includes("#")
            return (
              <div
                key={`${octave}-${note}`}
                className={cn(
                  "h-3 flex items-center justify-end pr-1 text-[8px] font-mono border-b border-border/30",
                  isBlack ? "bg-slate-800 text-slate-400" : "bg-slate-700 text-slate-300"
                )}
              >
                {i === 0 && `C${octave}`}
              </div>
            )
          })
        ))}
      </div>

      {/* Grid */}
      <div className="flex-1 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 flex flex-col-reverse">
          {Array.from({ length: totalKeys }).map((_, i) => {
            const noteIndex = i % 12
            const isBlack = notes[noteIndex].includes("#")
            return (
              <div
                key={i}
                className={cn(
                  "h-3 border-b border-border/20",
                  isBlack ? "bg-black/30" : "bg-black/10"
                )}
              />
            )
          })}
        </div>

        {/* Beat Grid Lines */}
        <div className="absolute inset-0 flex">
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 border-r",
                i % 4 === 3 ? "border-border/40" : "border-border/15"
              )}
            />
          ))}
        </div>

        {/* MIDI Notes */}
        {midiNotes.map((note, i) => (
          <div
            key={i}
            className="absolute rounded-sm cursor-pointer hover:brightness-110 transition-all"
            style={{
              left: `${note.start}%`,
              width: `${note.length}%`,
              bottom: `${(note.note / totalKeys) * 100}%`,
              height: `${100 / totalKeys}%`,
              backgroundColor: `oklch(0.7 0.2 295 / ${note.velocity})`,
              border: "1px solid oklch(0.8 0.2 295)",
            }}
          />
        ))}

        {/* Playhead */}
        <div 
          className="absolute top-0 bottom-0 w-px bg-[var(--cyan)] shadow-lg pointer-events-none z-10"
          style={{ left: "30%" }}
        />
      </div>
    </div>
  )
}
