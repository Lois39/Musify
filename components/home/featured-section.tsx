"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Heart } from "lucide-react"
import { useMusic } from "@/context/music-context"

export default function FeaturedSection() {
  const { playTrack } = useMusic()

  const featuredTrack = {
    id: "jennie-1",
    title: "You & Me",
    artist: { id: "jennie", name: "JENNIE (BLACKPINK)" },
    album: {
      id: "album-jennie",
      title: "You & Me - Single",
      cover: "/images/jennie-featured.png",
    },
    duration: 180,
    preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-4.mp3",
    type: "online" as const,
  }

  return (
    <Card className="w-full overflow-hidden border-none shadow-xl rounded-3xl bg-white/70 dark:bg-pink-950/50 backdrop-blur-sm">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20" />

        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 p-6 md:p-10 z-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              {featuredTrack.title}
            </h2>
            <p className="text-lg text-pink-600 dark:text-pink-300 mb-1">{featuredTrack.artist.name}</p>
            <p className="text-sm text-muted-foreground mb-6">Featured Track of the Day</p>

            <div className="flex gap-3">
              <Button
                onClick={() => playTrack(featuredTrack)}
                className="rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-none shadow-md"
              >
                <Play className="h-5 w-5 mr-2" />
                Play Now
              </Button>

              <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
                <Heart className="h-5 w-5 mr-2 text-pink-400" />
                Add to Favorites
              </Button>
            </div>
          </div>

          <div className="md:w-1/2 h-48 md:h-auto relative">
            <img
              src={featuredTrack.album.cover || "/placeholder.svg"}
              alt={featuredTrack.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white/70 dark:to-pink-950/50 md:hidden" />
          </div>
        </div>
      </div>
    </Card>
  )
}
