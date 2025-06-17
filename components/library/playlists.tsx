"use client"

import { useMusic } from "@/context/music-context"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PlusCircle, Play } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Playlists() {
  // Add some sample playlists with real images
  const { playlists, createPlaylist, setPlaylists } = useMusic()
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newPlaylistName, setNewPlaylistName] = useState("")

  // Add this useEffect to add some sample playlists on initial render
  useEffect(() => {
    if (playlists.length <= 1) {
      // Only add these if we just have the favorites playlist
      createPlaylist("Chill Vibes")
      createPlaylist("Party Mix")

      // Update the playlists with images
      setPlaylists((prev) =>
        prev.map((playlist, index) => {
          if (index === 0) return { ...playlist, coverImage: "/images/playlist-1.png" }
          if (index === 1) return { ...playlist, coverImage: "/images/playlist-2.png" }
          if (index === 2) return { ...playlist, coverImage: "/images/playlist-3.png" }
          return playlist
        }),
      )
    }
  }, [])

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim())
      setNewPlaylistName("")
      setIsCreateDialogOpen(false)
    }
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <Card
          className="rounded-2xl border-dashed border-2 border-pink-200 dark:border-pink-800 overflow-hidden hover:bg-pink-50 dark:hover:bg-pink-900/30 transition-colors cursor-pointer h-full"
          onClick={() => setIsCreateDialogOpen(true)}
        >
          <div className="aspect-square flex flex-col items-center justify-center p-4">
            <PlusCircle className="h-12 w-12 text-pink-300 mb-2" />
            <p className="text-center text-pink-600 dark:text-pink-300 font-medium">Create Playlist</p>
          </div>
        </Card>

        {playlists.map((playlist) => (
          <Link href={`/playlist/${playlist.id}`} key={playlist.id}>
            <Card className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden hover:shadow-md transition-shadow h-full">
              <div className="aspect-square bg-pink-100 dark:bg-pink-900 relative group">
                {playlist.coverImage ? (
                  <img
                    src={playlist.coverImage || "/placeholder.svg"}
                    alt={playlist.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-pink-300 text-4xl">🎵</div>
                )}

                <div className="absolute inset-0 bg-pink-500/0 group-hover:bg-pink-500/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <Button
                    size="icon"
                    className="h-12 w-12 rounded-full bg-white/90 dark:bg-pink-950/90 text-pink-500 shadow-lg"
                  >
                    <Play className="h-6 w-6 ml-0.5" />
                  </Button>
                </div>
              </div>

              <CardContent className="p-3">
                <h3 className="font-medium truncate text-pink-600 dark:text-pink-300">{playlist.name}</h3>
                <p className="text-xs text-muted-foreground truncate">
                  {playlist.tracks.length} {playlist.tracks.length === 1 ? "track" : "tracks"}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-white/90 dark:bg-pink-950/90 backdrop-blur-xl border-pink-200 dark:border-pink-800 rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-xl text-pink-600 dark:text-pink-300">Create New Playlist</DialogTitle>
          </DialogHeader>

          <div className="py-4">
            <Label htmlFor="playlist-name" className="text-pink-600 dark:text-pink-300">
              Playlist Name
            </Label>
            <Input
              id="playlist-name"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="My Cute Playlist"
              className="cute-input mt-2"
            />
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateDialogOpen(false)}
              className="rounded-full border-pink-200 dark:border-pink-800"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreatePlaylist}
              disabled={!newPlaylistName.trim()}
              className="rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-none"
            >
              Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
