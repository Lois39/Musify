"use client"

import { useMusic } from "@/context/music-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Clock, MoreHorizontal, Heart, Share2 } from "lucide-react"
import TrackItem from "@/components/track-item"
import { useEffect, useState } from "react"
import type { Playlist } from "@/types/music"

interface PlaylistComponentProps {
  id: string
}

export default function PlaylistComponent({ id }: PlaylistComponentProps) {
  const { playlists, playTrack } = useMusic()
  const [playlist, setPlaylist] = useState<Playlist | null>(null)

  useEffect(() => {
    const foundPlaylist = playlists.find((p) => p.id === id)
    setPlaylist(foundPlaylist || null)
  }, [id, playlists])

  if (!playlist) {
    return (
      <div className="text-center p-12">
        <h2 className="text-2xl font-bold mb-2 text-pink-600 dark:text-pink-300">Playlist not found</h2>
        <p className="text-muted-foreground">The playlist you're looking for doesn't exist or has been removed.</p>
      </div>
    )
  }

  const totalDuration = playlist.tracks.reduce((total, track) => total + (track.duration || 0), 0)
  const formatTotalDuration = () => {
    const minutes = Math.floor(totalDuration / 60)
    if (minutes < 60) {
      return `${minutes} min`
    }
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return `${hours} hr ${remainingMinutes} min`
  }

  const playFirstTrack = () => {
    if (playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0])
    }
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-6 items-center md:items-end mb-8">
        <div className="w-48 h-48 rounded-2xl bg-pink-100 dark:bg-pink-900 overflow-hidden shadow-lg border-2 border-pink-200 dark:border-pink-800">
          {playlist.coverImage ? (
            <img
              src={playlist.coverImage || "/placeholder.svg"}
              alt={playlist.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-pink-300 text-6xl">🎵</div>
          )}
        </div>

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            {playlist.name}
          </h1>

          <div className="text-muted-foreground mb-4">
            <span>
              {playlist.tracks.length} {playlist.tracks.length === 1 ? "track" : "tracks"}
            </span>
            {totalDuration > 0 && <span> • {formatTotalDuration()}</span>}
          </div>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <Button
              onClick={playFirstTrack}
              disabled={playlist.tracks.length === 0}
              className="rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-none"
            >
              <Play className="h-5 w-5 mr-2" />
              Play
            </Button>

            <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
              <Heart className="h-5 w-5 mr-2 text-pink-400" />
              Like
            </Button>

            <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
              <Share2 className="h-5 w-5 mr-2 text-pink-400" />
              Share
            </Button>

            <Button variant="ghost" size="icon" className="rounded-full">
              <MoreHorizontal className="h-5 w-5 text-pink-400" />
            </Button>
          </div>
        </div>
      </div>

      {playlist.tracks.length > 0 ? (
        <Card className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden">
          <div className="p-4 space-y-2">
            {playlist.tracks.map((track, index) => (
              <TrackItem key={`${track.id}-${index}`} track={track} onSelect={() => playTrack(track)} />
            ))}
          </div>
        </Card>
      ) : (
        <div className="text-center p-12 border-2 border-dashed border-pink-200 dark:border-pink-800 rounded-3xl">
          <Clock className="h-16 w-16 mx-auto mb-4 text-pink-200 dark:text-pink-800" />
          <h3 className="text-xl font-medium mb-2 text-pink-600 dark:text-pink-300">This playlist is empty</h3>
          <p className="text-muted-foreground mb-4">Add some tracks to start listening</p>
          <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
            Browse Music
          </Button>
        </div>
      )}
    </div>
  )
}
