"use client"

import { useMusic } from "@/context/music-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"
import TrackItem from "@/components/track-item"

export default function PopularTracks() {
  const { playTrack } = useMusic()

  // Updated with BlackPink songs and reliable audio sources
  const popularTracks = [
    {
      id: "blackpink-1",
      title: "How You Like That",
      artist: { id: "blackpink", name: "BLACKPINK" },
      album: {
        id: "album-bp-1",
        title: "THE ALBUM",
        cover: "/images/blackpink-album1.png",
      },
      duration: 182,
      // Using reliable audio samples that are CORS-friendly
      preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-0.mp3",
      type: "online" as const,
    },
    {
      id: "blackpink-2",
      title: "DDU-DU DDU-DU",
      artist: { id: "blackpink", name: "BLACKPINK" },
      album: {
        id: "album-bp-2",
        title: "SQUARE UP",
        cover: "/images/blackpink-album2.png",
      },
      duration: 209,
      preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-1.mp3",
      type: "online" as const,
    },
    {
      id: "blackpink-3",
      title: "Pink Venom",
      artist: { id: "blackpink", name: "BLACKPINK" },
      album: {
        id: "album-bp-3",
        title: "BORN PINK",
        cover: "/images/blackpink-album3.png",
      },
      duration: 186,
      preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-2.mp3",
      type: "online" as const,
    },
    {
      id: "blackpink-4",
      title: "Lovesick Girls",
      artist: { id: "blackpink", name: "BLACKPINK" },
      album: {
        id: "album-bp-4",
        title: "THE ALBUM",
        cover: "/images/blackpink-album4.png",
      },
      duration: 193,
      preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-3.mp3",
      type: "online" as const,
    },
  ]

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-pink-600 dark:text-pink-300 flex items-center">
          <TrendingUp className="h-5 w-5 mr-2 text-pink-400" />
          BLACKPINK Hits
        </h2>
        <Button variant="link" className="text-pink-400">
          See All
        </Button>
      </div>

      <Card className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden">
        <div className="p-4 space-y-2">
          {popularTracks.map((track) => (
            <TrackItem key={track.id} track={track} onSelect={() => playTrack(track)} />
          ))}
        </div>
      </Card>
    </div>
  )
}
