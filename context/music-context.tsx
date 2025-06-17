"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useRef } from "react"
import { useToast } from "@/components/ui/use-toast"
import { useNetworkStatus } from "@/hooks/use-network-status"
import type { Track, Playlist } from "@/types/music"

interface MusicContextType {
  currentTrack: Track | null
  isPlaying: boolean
  volume: number
  isMuted: boolean
  currentTime: number
  duration: number
  playlists: Playlist[]
  setPlaylists: React.Dispatch<React.SetStateAction<Playlist[]>>
  recentlyPlayed: Track[]
  queue: Track[]
  playTrack: (track: Track) => void
  togglePlayPause: () => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  seekTo: (time: number) => void
  addToPlaylist: (playlistId: string, track: Track) => void
  createPlaylist: (name: string) => void
  addToQueue: (track: Track) => void
  skipToNext: () => void
  skipToPrevious: () => void
}

const MusicContext = createContext<MusicContextType | undefined>(undefined)

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(80)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [wasPlayingBeforeOffline, setWasPlayingBeforeOffline] = useState(false)
  const [playlists, setPlaylists] = useState<Playlist[]>([
    {
      id: "favorites",
      name: "Favorites",
      tracks: [],
      coverImage: "/images/playlist-1.png",
    },
  ])
  const [recentlyPlayed, setRecentlyPlayed] = useState<Track[]>([])
  const [queue, setQueue] = useState<Track[]>([])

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

    // Add error event listener
    audio.addEventListener("error", handleAudioError)

    return () => {
      audio.removeEventListener("timeupdate", updateProgress)
      audio.removeEventListener("loadedmetadata", () => {})
      audio.removeEventListener("ended", handleTrackEnd)
      audio.removeEventListener("error", handleAudioError)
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
      toast({
        title: "Network Connection Restored",
        description: "Would you like to resume playback?",
        action: (
          <button
            onClick={handlePlay}
            className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-4 py-2 rounded-full text-xs"
          >
            Resume
          </button>
        ),
      })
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

    // Play next track in queue if available
    if (queue.length > 0) {
      const nextTrack = queue[0]
      const newQueue = queue.slice(1)
      setQueue(newQueue)
      playTrack(nextTrack)
    }
  }

  // New function to handle audio errors
  const handleAudioError = (e: Event) => {
    console.error("Audio error:", e)
    const audio = audioRef.current

    if (audio) {
      const errorCode = audio.error ? audio.error.code : 0
      let errorMessage = "An unknown error occurred during playback."

      switch (errorCode) {
        case 1:
          errorMessage = "Playback was aborted by the user."
          break
        case 2:
          errorMessage = "Network error occurred during playback."
          break
        case 3:
          errorMessage = "Audio decoding failed. The audio format may not be supported."
          break
        case 4:
          errorMessage = "The audio source is not accessible or has been blocked by CORS policy."
          break
      }

      setIsPlaying(false)

      toast({
        title: "Playback Error",
        description: errorMessage + " Trying fallback audio...",
        variant: "destructive",
      })

      // Try fallback audio if current track exists
      if (currentTrack) {
        tryFallbackAudio(currentTrack)
      }
    }
  }

  // New function to try fallback audio
  const tryFallbackAudio = (track: Track) => {
    if (audioRef.current) {
      const fallbackUrl = "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-0.mp3"

      audioRef.current.src = fallbackUrl
      audioRef.current.load()

      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true)
          toast({
            title: "Using Fallback Audio",
            description: "Playing a sample track instead.",
          })
        })
        .catch((error) => {
          console.error("Fallback playback failed:", error)
          setIsPlaying(false)
          toast({
            title: "Fallback Playback Failed",
            description: "Unable to play any audio. Please try again later.",
            variant: "destructive",
          })
        })
    }
  }

  const playTrack = (track: Track) => {
    setCurrentTrack(track)

    // Add to recently played
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter((t) => t.id !== track.id)
      return [track, ...filtered].slice(0, 20) // Keep only last 20 tracks
    })

    if (audioRef.current) {
      // Check if the URL is valid before trying to play
      const url = track.preview || track.url || ""

      if (!url) {
        toast({
          title: "Playback Error",
          description: "No audio source available for this track.",
          variant: "destructive",
        })
        return
      }

      audioRef.current.src = url
      audioRef.current.load()

      // Add a small delay before playing to ensure the audio is loaded
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current
            .play()
            .then(() => {
              setIsPlaying(true)
            })
            .catch((error) => {
              console.error("Playback failed:", error)
              setIsPlaying(false)

              // Try with fallback audio
              tryFallbackAudio(track)
            })
        }
      }, 100)
    }
  }

  const togglePlayPause = () => {
    if (isPlaying) {
      handlePause()
    } else {
      handlePlay()
    }
  }

  const handlePlay = () => {
    if (!currentTrack) return

    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch((error) => {
          console.error("Resume playback failed:", error)
          toast({
            title: "Playback Error",
            description: "Failed to resume playback. Please try again.",
            variant: "destructive",
          })
        })
    }
  }

  const handlePause = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
    }
  }

  const setVolume = (newVolume: number) => {
    setVolumeState(newVolume)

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

  const seekTo = (time: number) => {
    setCurrentTime(time)

    if (audioRef.current) {
      audioRef.current.currentTime = time
    }
  }

  const addToPlaylist = (playlistId: string, track: Track) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id === playlistId) {
          // Check if track already exists in playlist
          const exists = playlist.tracks.some((t) => t.id === track.id)
          if (!exists) {
            return {
              ...playlist,
              tracks: [...playlist.tracks, track],
            }
          }
        }
        return playlist
      }),
    )

    toast({
      title: "Added to Playlist",
      description: `"${track.title}" has been added to your playlist.`,
    })
  }

  const createPlaylist = (name: string) => {
    const newPlaylist: Playlist = {
      id: `playlist-${Date.now()}`,
      name,
      tracks: [],
      coverImage: "/placeholder.svg?height=300&width=300",
    }

    setPlaylists((prev) => [...prev, newPlaylist])

    toast({
      title: "Playlist Created",
      description: `"${name}" playlist has been created.`,
    })

    return newPlaylist.id
  }

  const addToQueue = (track: Track) => {
    setQueue((prev) => [...prev, track])

    toast({
      title: "Added to Queue",
      description: `"${track.title}" has been added to your queue.`,
    })
  }

  const skipToNext = () => {
    if (queue.length > 0) {
      const nextTrack = queue[0]
      const newQueue = queue.slice(1)
      setQueue(newQueue)
      playTrack(nextTrack)
    }
  }

  const skipToPrevious = () => {
    if (recentlyPlayed.length > 1) {
      // Skip the current track and get the previous one
      const previousTrack = recentlyPlayed[1]
      playTrack(previousTrack)
    }
  }

  // Update the value object to include setPlaylists
  const value = {
    currentTrack,
    isPlaying,
    volume,
    isMuted,
    currentTime,
    duration,
    playlists,
    setPlaylists,
    recentlyPlayed,
    queue,
    playTrack,
    togglePlayPause,
    setVolume,
    toggleMute,
    seekTo,
    addToPlaylist,
    createPlaylist,
    addToQueue,
    skipToNext,
    skipToPrevious,
  }

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

export function useMusic() {
  const context = useContext(MusicContext)
  if (context === undefined) {
    throw new Error("useMusic must be used within a MusicProvider")
  }
  return context
}
