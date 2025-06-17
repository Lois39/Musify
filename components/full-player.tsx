"use client"

import { useMusic } from "@/context/music-context"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, X, Heart, Repeat, Shuffle, ListPlus } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { useState } from "react"

interface FullPlayerProps {
  onClose: () => void
}

export default function FullPlayer({ onClose }: FullPlayerProps) {
  const {
    currentTrack,
    isPlaying,
    togglePlayPause,
    currentTime,
    duration,
    volume,
    isMuted,
    setVolume,
    toggleMute,
    seekTo,
    skipToNext,
    skipToPrevious,
    addToPlaylist,
  } = useMusic()

  const [isLiked, setIsLiked] = useState(false)

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  const toggleLike = () => {
    setIsLiked(!isLiked)

    if (!isLiked && currentTrack) {
      addToPlaylist("favorites", currentTrack)
    }
  }

  if (!currentTrack) return null

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden bg-white/90 dark:bg-pink-950/90 backdrop-blur-xl border-pink-200 dark:border-pink-800 rounded-3xl">
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 h-8 w-8 rounded-full bg-black/20 hover:bg-black/30 text-white"
          >
            <X className="h-4 w-4" />
          </Button>

          <div className="flex flex-col md:flex-row p-6 gap-8">
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-pink-100 dark:bg-pink-900 overflow-hidden border-2 border-pink-200 dark:border-pink-800 shadow-xl float-animation">
                {currentTrack.album?.cover ? (
                  <img
                    src={currentTrack.album.cover || "/placeholder.svg"}
                    alt={currentTrack.album.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-pink-300 text-6xl">🎵</div>
                )}
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  {currentTrack.title}
                </h2>
                <p className="text-lg text-pink-600 dark:text-pink-300">
                  {currentTrack.artist?.name || "Unknown Artist"}
                </p>
                {currentTrack.album?.title && (
                  <p className="text-sm text-muted-foreground">{currentTrack.album.title}</p>
                )}
              </div>

              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-pink-500 dark:text-pink-300">{formatTime(currentTime)}</span>
                  <span className="text-sm text-pink-500 dark:text-pink-300">{formatTime(duration)}</span>
                </div>
                <Slider
                  value={[currentTime]}
                  max={duration || 100}
                  step={0.1}
                  onValueChange={(value) => seekTo(value[0])}
                  className="mb-6"
                />

                <div className="flex items-center justify-center gap-6">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50 text-pink-500"
                  >
                    <Shuffle className="h-5 w-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={skipToPrevious}
                    className="h-12 w-12 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50 text-pink-600"
                  >
                    <SkipBack className="h-6 w-6" />
                  </Button>

                  <Button
                    size="icon"
                    onClick={togglePlayPause}
                    className="h-16 w-16 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-none shadow-lg"
                  >
                    {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={skipToNext}
                    className="h-12 w-12 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50 text-pink-600"
                  >
                    <SkipForward className="h-6 w-6" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50 text-pink-500"
                  >
                    <Repeat className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleMute}
                    className="h-10 w-10 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50"
                  >
                    {isMuted ? (
                      <VolumeX className="h-5 w-5 text-pink-400" />
                    ) : (
                      <Volume2 className="h-5 w-5 text-pink-400" />
                    )}
                  </Button>
                  <Slider
                    value={[isMuted ? 0 : volume]}
                    max={100}
                    step={1}
                    onValueChange={(value) => setVolume(value[0])}
                    className="w-28"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleLike}
                    className="h-10 w-10 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50"
                  >
                    <Heart className="h-5 w-5 text-pink-500" fill={isLiked ? "currentColor" : "none"} />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/50"
                  >
                    <ListPlus className="h-5 w-5 text-pink-500" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
