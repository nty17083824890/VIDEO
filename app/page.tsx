import { TopNav } from "@/components/daw/top-nav"
import { FileBrowser } from "@/components/daw/file-browser"
import { TrackList } from "@/components/daw/track-list"
import { BottomPanel } from "@/components/daw/bottom-panel"

export default function MidiPlayerPage() {
  return (
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      {/* Top Navigation */}
      <TopNav />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - File Browser */}
        <aside className="w-56 shrink-0 border-r border-border overflow-hidden">
          <FileBrowser className="h-full" />
        </aside>

        {/* Center - Track List and Bottom Panel */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Track Arrangement */}
          <div className="flex-1 overflow-hidden">
            <TrackList className="h-full" />
          </div>

          {/* Bottom Panel - Piano Roll / Mixer */}
          <BottomPanel className="h-48" />
        </main>
      </div>
    </div>
  )
}
