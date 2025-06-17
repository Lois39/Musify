"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, Loader2 } from "lucide-react"
import { useMusic } from "@/context/music-context"
import { useNetworkStatus } from "@/hooks/use-network-status"
import TrackItem from "@/components/track-item"
import type { Track } from "@/types/music"

export default function SearchComponent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Track[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { playTrack } = useMusic()
  const { isOnline } = useNetworkStatus()

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!searchQuery.trim() || !isOnline) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/music?q=${encodeURIComponent(searchQuery)}`)

      if (!response.ok) {
        throw new Error("Failed to search for tracks")
      }

      const data = await response.json()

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

        setSearchResults(formattedTracks)
      } else {
        setSearchResults([])
      }
    } catch (err) {
      console.error("Error searching tracks:", err)
      setError("Failed to search for tracks. Please try again later.")
      setSearchResults([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex gap-2">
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
        </div>
      </form>

      {!isOnline && (
        <div className="p-4 mb-6 text-sm text-amber-700 bg-amber-100/80 rounded-2xl border-2 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800">
          <p className="heart-bullet">You are currently offline.</p>
          <p className="heart-bullet">Connect to the internet to search for tracks.</p>
        </div>
      )}

      {error && (
        <div className="p-4 mb-6 text-sm text-red-700 bg-red-100/80 rounded-2xl border-2 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800">
          {error}
        </div>
      )}

      {searchResults.length > 0 ? (
        <Card className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden">
          <div className="p-4 space-y-2">
            {searchResults.map((track) => (
              <TrackItem key={track.id} track={track} onSelect={() => playTrack(track)} />
            ))}
          </div>
        </Card>
      ) : isLoading ? (
        <div className="flex justify-center p-12">
          <div className="relative">
            <Loader2 className="h-10 w-10 animate-spin text-pink-400" />
          </div>
        </div>
      ) : searchQuery && !error ? (
        <div className="text-center p-12 text-muted-foreground">
          No results found for "{searchQuery}". Try a different search term.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Pop", "Rock", "Hip Hop", "Electronic", "K-Pop", "Indie", "Jazz", "Classical"].map((genre) => (
            <Card
              key={genre}
              className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSearchQuery(genre)}
            >
              <div className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 dark:from-pink-800 dark:to-purple-800 flex items-center justify-center">
                <span className="text-lg font-medium text-pink-600 dark:text-pink-300">{genre}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
