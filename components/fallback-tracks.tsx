"use client"
import type { Track } from "@/types/music"
import TrackItem from "@/components/track-item"
import { Sparkles } from "lucide-react"

interface FallbackTracksProps {
  onTrackSelect: (track: Track) => void
}

export default function FallbackTracks({ onTrackSelect }: FallbackTracksProps) {
  // Update the fallback tracks with real images
  const fallbackTracks: Track[] = [
    {
      id: "fallback1",
      title: "Dreamy Piano Melody",
      artist: { id: "fallback-artist", name: "Cute Tunes" },
      album: {
        id: "fallback-album",
        title: "Kawaii Beats",
        cover: "/images/album-5.png",
      },
      duration: 30,
      preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-3.mp3",
      type: "online",
    },
    {
      id: "fallback2",
      title: "Sweet Electronic Vibes",
      artist: { id: "fallback-artist", name: "Cute Tunes" },
      album: {
        id: "fallback-album",
        title: "Kawaii Beats",
        cover: "/images/album-6.png",
      },
      duration: 45,
      preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-4.mp3",
      type: "online",
    },
  ]

  return (
    <div>
      <div className="p-4 mb-4 text-sm text-pink-700 bg-pink-100/80 rounded-2xl border-2 border-pink-200 dark:bg-pink-900/20 dark:text-pink-300 dark:border-pink-800">
        <p className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-pink-400" />
          Unable to connect to the music service. Showing cute sample tracks instead!
        </p>
      </div>

      <div className="space-y-2">
        {fallbackTracks.map((track) => (
          <TrackItem key={track.id} track={track} onSelect={() => onTrackSelect(track)} />
        ))}
      </div>
    </div>
  )
}
