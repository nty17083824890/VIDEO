"use client"

import { useState } from "react"
import { 
  Folder, 
  FolderOpen, 
  Music, 
  FileAudio, 
  Lightbulb,
  ChevronRight,
  ChevronDown,
  Search,
  Plus
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

interface FileItem {
  id: string
  name: string
  type: "folder" | "audio" | "midi" | "dmx"
  children?: FileItem[]
}

const sampleFiles: FileItem[] = [
  {
    id: "1",
    name: "演出节目单",
    type: "folder",
    children: [
      {
        id: "1-1",
        name: "开幕式",
        type: "folder",
        children: [
          { id: "1-1-1", name: "开场音乐.wav", type: "audio" },
          { id: "1-1-2", name: "开幕灯光.dmx", type: "dmx" },
          { id: "1-1-3", name: "主题曲.mid", type: "midi" },
        ]
      },
      {
        id: "1-2",
        name: "第一幕",
        type: "folder",
        children: [
          { id: "1-2-1", name: "场景过渡.wav", type: "audio" },
          { id: "1-2-2", name: "舞蹈配乐.mid", type: "midi" },
        ]
      },
      {
        id: "1-3",
        name: "第二幕",
        type: "folder",
        children: [
          { id: "1-3-1", name: "高潮音乐.wav", type: "audio" },
          { id: "1-3-2", name: "激光效果.dmx", type: "dmx" },
        ]
      },
    ]
  },
  {
    id: "2",
    name: "音效库",
    type: "folder",
    children: [
      { id: "2-1", name: "掌声.wav", type: "audio" },
      { id: "2-2", name: "雷声.wav", type: "audio" },
      { id: "2-3", name: "风声.wav", type: "audio" },
    ]
  },
  {
    id: "3",
    name: "MIDI 模板",
    type: "folder",
    children: [
      { id: "3-1", name: "钢琴伴奏.mid", type: "midi" },
      { id: "3-2", name: "弦乐编排.mid", type: "midi" },
      { id: "3-3", name: "打击乐.mid", type: "midi" },
    ]
  },
  {
    id: "4",
    name: "灯光预设",
    type: "folder",
    children: [
      { id: "4-1", name: "全场暖色.dmx", type: "dmx" },
      { id: "4-2", name: "蓝色舞台.dmx", type: "dmx" },
      { id: "4-3", name: "追光效果.dmx", type: "dmx" },
    ]
  },
]

interface FileTreeItemProps {
  item: FileItem
  level: number
  selectedId: string | null
  onSelect: (id: string) => void
}

function FileTreeItem({ item, level, selectedId, onSelect }: FileTreeItemProps) {
  const [isOpen, setIsOpen] = useState(level === 0)
  const hasChildren = item.children && item.children.length > 0

  const getIcon = () => {
    if (item.type === "folder") {
      return isOpen ? (
        <FolderOpen className="h-3.5 w-3.5 text-yellow-500" />
      ) : (
        <Folder className="h-3.5 w-3.5 text-yellow-500/70" />
      )
    }
    if (item.type === "audio") {
      return <FileAudio className="h-3.5 w-3.5 text-[var(--cyan)]" />
    }
    if (item.type === "midi") {
      return <Music className="h-3.5 w-3.5 text-[var(--purple)]" />
    }
    if (item.type === "dmx") {
      return <Lightbulb className="h-3.5 w-3.5 text-[var(--orange)]" />
    }
    return null
  }

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-1 py-0.5 px-1 rounded cursor-pointer text-xs",
          "hover:bg-muted/50 transition-colors",
          selectedId === item.id && "bg-muted text-[var(--cyan)]"
        )}
        style={{ paddingLeft: `${level * 12 + 4}px` }}
        onClick={() => {
          if (hasChildren) {
            setIsOpen(!isOpen)
          }
          onSelect(item.id)
        }}
      >
        {hasChildren ? (
          <span className="w-3 h-3 flex items-center justify-center">
            {isOpen ? (
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
            )}
          </span>
        ) : (
          <span className="w-3" />
        )}
        {getIcon()}
        <span className="truncate">{item.name}</span>
      </div>
      {hasChildren && isOpen && (
        <div>
          {item.children!.map(child => (
            <FileTreeItem
              key={child.id}
              item={child}
              level={level + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface FileBrowserProps {
  className?: string
}

export function FileBrowser({ className }: FileBrowserProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className={cn("flex flex-col h-full bg-sidebar", className)}>
      {/* Header */}
      <div className="p-2 border-b border-sidebar-border">
        <div className="flex items-center gap-1 mb-2">
          <h2 className="text-xs font-semibold text-sidebar-foreground uppercase tracking-wider">
            文件浏览器
          </h2>
          <Button variant="ghost" size="icon" className="h-5 w-5 ml-auto">
            <Plus className="h-3 w-3" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
          <Input
            placeholder="搜索文件..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="h-7 text-xs pl-7 bg-input border-sidebar-border"
          />
        </div>
      </div>

      {/* File Tree */}
      <ScrollArea className="flex-1">
        <div className="p-1">
          {sampleFiles.map(item => (
            <FileTreeItem
              key={item.id}
              item={item}
              level={0}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Legend */}
      <div className="p-2 border-t border-sidebar-border">
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <FileAudio className="h-3 w-3 text-[var(--cyan)]" />
            音频
          </span>
          <span className="flex items-center gap-1">
            <Music className="h-3 w-3 text-[var(--purple)]" />
            MIDI
          </span>
          <span className="flex items-center gap-1">
            <Lightbulb className="h-3 w-3 text-[var(--orange)]" />
            DMX
          </span>
        </div>
      </div>
    </div>
  )
}
