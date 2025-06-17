"use client"

import { Play, Pause, Heart, Music } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Track } from "@/types/music"
import { useState } from "react"

interface TrackItemProps {
  track: Track
  onSelect: () => void
  isPlaying?: boolean
}

export default function TrackItem({ track, onSelect, isPlaying = false }: TrackItemProps) {
  const [isHovered, setIsHovered] = useState(false)

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`
  }

  return (
    <div
      className="flex items-center p-3 rounded-2xl hover:bg-pink-50 dark:hover:bg-pink-900/30 transition-colors cursor-pointer border-2 border-transparent hover:border-pink-200 dark:hover:border-pink-800"
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-900 flex-shrink-0 overflow-hidden mr-3 border border-pink-200 dark:border-pink-800">
        {track.album?.cover ? (
          <img
            src={track.album.cover || "/placeholder.svg"}
            alt={track.album?.title || "Album cover"}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-pink-300">
            <Music className="h-6 w-6" />
          </div>
        )}
      </div>

      <div className="flex-grow min-w-0">
        <div className="font-medium truncate text-pink-600 dark:text-pink-300">{track.title}</div>
        <div className="text-sm text-muted-foreground truncate flex items-center">
          {track.artist?.name || "Unknown Artist"}
          {track.album?.title && ` • ${track.album.title}`}
          {isHovered && <Heart className="h-3 w-3 text-pink-400 ml-1 inline" fill="currentColor" />}
        </div>
      </div>

      <div className="flex items-center gap-2 ml-2">
        {track.duration > 0 && <span className="text-xs text-pink-400">{formatDuration(track.duration)}</span>}

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 flex-shrink-0 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50"
          onClick={(e) => {
            e.stopPropagation()
            onSelect()
          }}
        >
          {isPlaying ? <Pause className="h-4 w-4 text-pink-500" /> : <Play className="h-4 w-4 text-pink-500" />}
        </Button>
      </div>
    </div>
  )
}
