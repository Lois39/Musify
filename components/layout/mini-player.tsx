"use client"

import { useMusic } from "@/context/music-context"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, SkipBack, SkipForward, Maximize2 } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import FullPlayer from "@/components/full-player"

export default function MiniPlayer() {
  const { currentTrack, isPlaying, togglePlayPause, currentTime, duration, seekTo, skipToNext, skipToPrevious } =
    useMusic()

  const [showFullPlayer, setShowFullPlayer] = useState(false)

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  if (!currentTrack) return null

  return (
    <>
      {/* Fixed the z-index and positioning to avoid overlap with mobile nav */}
      <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-10 md:left-64 h-20 bg-white/80 dark:bg-pink-950/80 backdrop-blur-md border-t border-pink-200 dark:border-pink-800">
        <div className="flex items-center h-full px-4">
          <div className="flex items-center flex-1 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-900 flex-shrink-0 overflow-hidden mr-3 border border-pink-200 dark:border-pink-800">
              {currentTrack.album?.cover ? (
                <img
                  src={currentTrack.album.cover || "/placeholder.svg"}
                  alt={currentTrack.album.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-pink-300">🎵</div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <Link
                href={`/track/${currentTrack.id}`}
                className="font-medium truncate block text-pink-600 dark:text-pink-300 hover:underline"
              >
                {currentTrack.title}
              </Link>
              <p className="text-xs text-muted-foreground truncate">{currentTrack.artist?.name || "Unknown Artist"}</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 flex-1 justify-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={skipToPrevious}
              className="h-8 w-8 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50"
            >
              <SkipBack className="h-4 w-4" />
            </Button>

            <Button
              size="icon"
              onClick={togglePlayPause}
              className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-none"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={skipToNext}
              className="h-8 w-8 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50"
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex md:hidden">
            <Button
              size="icon"
              onClick={togglePlayPause}
              className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-none"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
            </Button>
          </div>

          <div className="hidden md:block flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-10 text-right">{formatTime(currentTime)}</span>
              <Slider
                value={[currentTime]}
                max={duration || 100}
                step={0.1}
                onValueChange={(value) => seekTo(value[0])}
                className="w-full max-w-[200px]"
              />
              <span className="text-xs text-muted-foreground w-10">{formatTime(duration)}</span>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowFullPlayer(true)}
                className="h-8 w-8 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50"
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {showFullPlayer && <FullPlayer onClose={() => setShowFullPlayer(false)} />}
    </>
  )
}
