"use client"

import { useMusic } from "@/context/music-context"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Card, CardContent } from "@/components/ui/card"
import { Play, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RecentlyPlayed() {
  const { recentlyPlayed, playTrack } = useMusic()

  if (recentlyPlayed.length === 0) {
    return null
  }

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-pink-600 dark:text-pink-300 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-pink-400" />
          Recently Played
        </h2>
        <Button variant="link" className="text-pink-400">
          See All
        </Button>
      </div>

      <ScrollArea className="w-full whitespace-nowrap pb-4">
        <div className="flex gap-4">
          {recentlyPlayed.map((track) => (
            <Card
              key={track.id}
              className="w-[180px] rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden flex-shrink-0"
            >
              <div className="relative group">
                <div className="w-full h-[180px] bg-pink-100 dark:bg-pink-900">
                  {track.album?.cover ? (
                    <img
                      src={track.album.cover || "/placeholder.svg"}
                      alt={track.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-pink-300 text-4xl">🎵</div>
                  )}
                </div>

                <div className="absolute inset-0 bg-pink-500/0 group-hover:bg-pink-500/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button
                    size="icon"
                    onClick={() => playTrack(track)}
                    className="h-12 w-12 rounded-full bg-white/90 dark:bg-pink-950/90 text-pink-500 shadow-lg"
                  >
                    <Play className="h-6 w-6 ml-0.5" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-3">
                <h3 className="font-medium truncate text-pink-600 dark:text-pink-300">{track.title}</h3>
                <p className="text-xs text-muted-foreground truncate">{track.artist?.name || "Unknown Artist"}</p>
              </CardContent>
            </Card>
          ))}

          {recentlyPlayed.length < 5 &&
            Array.from({ length: 5 - recentlyPlayed.length }).map((_, i) => (
              <Card
                key={`placeholder-${i}`}
                className="w-[180px] rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden flex-shrink-0 opacity-0"
              >
                <div className="w-full h-[180px]" />
                <CardContent className="p-3">
                  <h3 className="font-medium truncate">Placeholder</h3>
                  <p className="text-xs truncate">Placeholder</p>
                </CardContent>
              </Card>
            ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
