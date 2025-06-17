"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search, Loader2, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import type { Track } from "@/types/music"
import TrackItem from "@/components/track-item"
import FallbackTracks from "@/components/fallback-tracks"

interface OnlineLibraryProps {
  onTrackSelect: (track: Track) => void
  isOnline: boolean
}

export default function OnlineLibrary({ onTrackSelect, isOnline }: OnlineLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [tracks, setTracks] = useState<Track[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchTracks = async (query: string) => {
    if (!isOnline) {
      setError("You are offline. Please connect to the internet to search for tracks.")
      return
    }

    if (!query.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      // Use our server-side API route instead of directly calling Deezer
      const response = await fetch(`/api/music?q=${encodeURIComponent(query)}`)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to fetch tracks")
      }

      const data = await response.json()

      // Check if we have data or if we're using fallback data
      if (data.error) {
        console.warn("Using fallback data due to API error:", data.error)
      }

      if (data.data && Array.isArray(data.data)) {
        const formattedTracks: Track[] = data.data.map((item: any) => ({
          id: item.id.toString(),
          title: item.title,
          artist: {
            id: item.artist.id.toString(),
            name: item.artist.name,
          },
          album: {
            id: item.album.id.toString(),
            title: item.album.title,
            cover: item.album.cover_medium || item.album.cover,
          },
          duration: item.duration,
          preview: item.preview,
          type: "online",
        }))

        setTracks(formattedTracks)
      } else {
        setTracks([])
      }
    } catch (err) {
      console.error("Error fetching tracks:", err)
      setError("Failed to fetch tracks. Please try again later.")
      setTracks([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    searchTracks(searchQuery)
  }

  // Load some popular tracks on initial render
  useEffect(() => {
    if (isOnline) {
      searchTracks("popular")
    }
  }, [isOnline])

  return (
    <div>
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <Input
          placeholder="Search for songs, artists, or albums..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          disabled={!isOnline || isLoading}
          className="cute-input"
        />
        <Button
          type="submit"
          disabled={!isOnline || isLoading || !searchQuery.trim()}
          className="cute-button bg-gradient-to-r from-pink-400 to-purple-400 border-none"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
        </Button>
      </form>

      {error && (
        <div className="p-4 mb-4 text-sm text-red-700 bg-red-100/80 rounded-2xl border-2 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800">
          {error}
        </div>
      )}

      {!isOnline && (
        <div className="p-4 mb-4 text-sm text-amber-700 bg-amber-100/80 rounded-2xl border-2 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800">
          <p className="heart-bullet">You are currently offline.</p>
          <p className="heart-bullet">Switch to the Local Library tab to play your downloaded tracks.</p>
        </div>
      )}

      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
        {isLoading ? (
          <div className="flex justify-center p-8">
            <div className="relative">
              <Loader2 className="h-8 w-8 animate-spin text-pink-400" />
              <Sparkles className="h-4 w-4 text-pink-300 absolute -top-1 -right-1" />
            </div>
          </div>
        ) : tracks.length > 0 ? (
          tracks.map((track) => <TrackItem key={track.id} track={track} onSelect={() => onTrackSelect(track)} />)
        ) : error ? (
          <FallbackTracks onTrackSelect={onTrackSelect} />
        ) : (
          <div className="text-center p-8 text-muted-foreground">
            {isOnline
              ? "No tracks found. Try searching for something else."
              : "Connect to the internet to search for tracks."}
          </div>
        )}
      </div>
    </div>
  )
}
