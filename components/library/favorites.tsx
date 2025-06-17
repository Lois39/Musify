"use client"

import { useMusic } from "@/context/music-context"
import { Card } from "@/components/ui/card"
import TrackItem from "@/components/track-item"
import { Heart } from "lucide-react"

export default function Favorites() {
  const { playlists, playTrack } = useMusic()

  // Find the favorites playlist
  const favoritesPlaylist = playlists.find((playlist) => playlist.id === "favorites")

  return (
    <div>
      {favoritesPlaylist && favoritesPlaylist.tracks.length > 0 ? (
        <Card className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden">
          <div className="p-4 space-y-2">
            {favoritesPlaylist.tracks.map((track) => (
              <TrackItem key={track.id} track={track} onSelect={() => playTrack(track)} />
            ))}
          </div>
        </Card>
      ) : (
        <div className="text-center p-12">
          <Heart className="h-16 w-16 mx-auto mb-4 text-pink-200 dark:text-pink-800" />
          <h3 className="text-xl font-medium mb-2 text-pink-600 dark:text-pink-300">No favorites yet</h3>
          <p className="text-muted-foreground">
            Add songs to your favorites by clicking the heart icon while playing a track.
          </p>
        </div>
      )}
    </div>
  )
}
