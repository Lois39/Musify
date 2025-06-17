"use client"

import { useState, useEffect, useRef } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { useToast } from "@/components/ui/use-toast"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music, Wifi, Sparkles, Headphones } from "lucide-react"
import NetworkStatus from "@/components/network-status"
import OnlineLibrary from "@/components/online-library"
import LocalLibrary from "@/components/local-library"
import { useNetworkStatus } from "@/hooks/use-network-status"
import type { Track } from "@/types/music"

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [volume, setVolume] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [wasPlayingBeforeOffline, setWasPlayingBeforeOffline] = useState(false)
  const [showResumePrompt, setShowResumePrompt] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { isOnline } = useNetworkStatus()
  const { toast } = useToast()

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio()

    const audio = audioRef.current

    audio.addEventListener("timeupdate", updateProgress)
    audio.addEventListener("loadedmetadata", () => {
      setDuration(audio.duration)
    })
    audio.addEventListener("ended", handleTrackEnd)

    return () => {
      audio.removeEventListener("timeupdate", updateProgress)
      audio.removeEventListener("loadedmetadata", () => {})
      audio.removeEventListener("ended", handleTrackEnd)
      audio.pause()
    }
  }, [])

  // Handle network status changes
  useEffect(() => {
    if (!isOnline && isPlaying) {
      handlePause()
      setWasPlayingBeforeOffline(true)
      toast({
        title: "Network Connection Lost",
        description: "Music playback has been paused due to network disconnection.",
        variant: "destructive",
      })
    } else if (isOnline && wasPlayingBeforeOffline) {
      setShowResumePrompt(true)
      setWasPlayingBeforeOffline(false)
    }
  }, [isOnline])

  const updateProgress = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleTrackEnd = () => {
    setIsPlaying(false)
    setCurrentTime(0)
    // Could implement auto-play next track functionality here
  }

  const handlePlayPause = () => {
    if (isPlaying) {
      handlePause()
    } else {
      handlePlay()
    }
  }

  const handlePlay = () => {
    if (!currentTrack) return

    if (audioRef.current) {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  const handlePause = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0]
    setVolume(newVolume)

    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100
    }

    if (newVolume === 0) {
      setIsMuted(true)
    } else {
      setIsMuted(false)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume / 100
        setIsMuted(false)
      } else {
        audioRef.current.volume = 0
        setIsMuted(true)
      }
    }
  }

  const handleTimeChange = (value: number[]) => {
    const newTime = value[0]
    setCurrentTime(newTime)

    if (audioRef.current) {
      audioRef.current.currentTime = newTime
    }
  }

  const handleTrackSelect = (track: Track) => {
    if (currentTrack?.id === track.id) {
      handlePlayPause()
      return
    }

    setCurrentTrack(track)

    if (audioRef.current) {
      audioRef.current.src = track.preview || track.url
      audioRef.current.load()

      // Auto-play when selecting a new track
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch((error) => {
          console.error("Playback failed:", error)
          setIsPlaying(false)
          toast({
            title: "Playback Error",
            description: "Failed to play the selected track. Please try again.",
            variant: "destructive",
          })
        })
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`
  }

  const handleResumePlayback = () => {
    handlePlay()
    setShowResumePrompt(false)
  }

  const handleDeclineResume = () => {
    setShowResumePrompt(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <NetworkStatus />

      {showResumePrompt && (
        <Card className="cute-card bg-pink-50/80 dark:bg-pink-900/20 border-pink-200 dark:border-pink-800">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <h3 className="font-medium flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-pink-400" />
                Network Connection Restored
              </h3>
              <p className="text-sm text-muted-foreground">Would you like to resume playback?</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleDeclineResume} className="cute-button">
                No
              </Button>
              <Button
                onClick={handleResumePlayback}
                className="cute-button bg-gradient-to-r from-pink-400 to-purple-400 border-none"
              >
                Yes, Resume
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="w-full cute-card overflow-hidden bg-white/80 dark:bg-pink-950/30">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/3 flex flex-col items-center justify-center">
              <div className="w-48 h-48 rounded-3xl bg-pink-100 dark:bg-pink-900 flex items-center justify-center mb-4 overflow-hidden border-2 border-pink-200 dark:border-pink-800 float-animation">
                {currentTrack?.album?.cover ? (
                  <img
                    src={currentTrack.album.cover || "/placeholder.svg"}
                    alt={currentTrack.album?.title || "Album cover"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Headphones className="w-16 h-16 text-pink-300" />
                )}
              </div>

              <div className="text-center mb-4">
                <h2 className="text-xl font-bold truncate max-w-xs bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  {currentTrack?.title || "No track selected"}
                </h2>
                <p className="text-sm text-pink-500 dark:text-pink-300 truncate max-w-xs">
                  {currentTrack?.artist?.name || "Select a track to play"}
                </p>
              </div>

              <div className="w-full max-w-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-pink-500 dark:text-pink-300">{formatTime(currentTime)}</span>
                  <span className="text-xs text-pink-500 dark:text-pink-300">{formatTime(duration)}</span>
                </div>
                <Slider
                  value={[currentTime]}
                  max={duration || 100}
                  step={0.1}
                  onValueChange={handleTimeChange}
                  disabled={!currentTrack}
                  className="mb-6"
                />

                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={!currentTrack}
                    onClick={() => {
                      /* Previous track logic */
                    }}
                    className="cute-button border-pink-200 dark:border-pink-800"
                  >
                    <SkipBack className="h-5 w-5" />
                  </Button>

                  <Button
                    size="icon"
                    className="h-14 w-14 cute-button bg-gradient-to-r from-pink-400 to-purple-400 border-none"
                    disabled={!currentTrack}
                    onClick={handlePlayPause}
                  >
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    disabled={!currentTrack}
                    onClick={() => {
                      /* Next track logic */
                    }}
                    className="cute-button border-pink-200 dark:border-pink-800"
                  >
                    <SkipForward className="h-5 w-5" />
                  </Button>
                </div>

                <div className="flex items-center mt-6">
                  <Button variant="ghost" size="icon" onClick={toggleMute} disabled={!currentTrack}>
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
                    onValueChange={handleVolumeChange}
                    disabled={!currentTrack}
                    className="w-28"
                  />
                </div>
              </div>
            </div>

            <div className="w-full md:w-2/3">
              <Tabs defaultValue="online" className="w-full">
                <TabsList className="mb-4 bg-pink-100 dark:bg-pink-900/50 p-1 rounded-full">
                  <TabsTrigger
                    value="online"
                    className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
                  >
                    <div className="flex items-center gap-2">
                      <Wifi className="h-4 w-4" />
                      <span>Online Library</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger
                    value="local"
                    className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
                  >
                    <div className="flex items-center gap-2">
                      <Music className="h-4 w-4" />
                      <span>Local Library</span>
                    </div>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="online">
                  <OnlineLibrary onTrackSelect={handleTrackSelect} isOnline={isOnline} />
                </TabsContent>

                <TabsContent value="local">
                  <LocalLibrary onTrackSelect={handleTrackSelect} />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
