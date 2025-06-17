"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Music, Trash2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { useMusic } from "@/context/music-context"
import TrackItem from "@/components/track-item"
import type { Track } from "@/types/music"

export default function LocalFiles() {
  const [localTracks, setLocalTracks] = useState<Track[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()
  const { playTrack } = useMusic()

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files

    if (!files || files.length === 0) return

    const newTracks: Track[] = []

    Array.from(files).forEach((file) => {
      // Check if it's an audio file
      if (!file.type.startsWith("audio/")) {
        toast({
          title: "Invalid File",
          description: `${file.name} is not an audio file.`,
          variant: "destructive",
        })
        return
      }

      // Create a URL for the file
      const url = URL.createObjectURL(file)

      // Extract metadata from filename
      const title = file.name.replace(/\.[^/.]+$/, "") // Remove extension

      const newTrack: Track = {
        id: `local-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        title,
        artist: { id: "local", name: "Local File" },
        duration: 0, // We'll update this when the audio loads
        url,
        file,
        type: "local",
      }

      newTracks.push(newTrack)
    })

    setLocalTracks((prev) => [...prev, ...newTracks])

    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }

    toast({
      title: "Files Added",
      description: `${newTracks.length} track(s) added to your local library.`,
    })
  }

  const handleRemoveTrack = (trackId: string) => {
    setLocalTracks((prev) => prev.filter((track) => track.id !== trackId))
  }

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  return (
    <div>
      <div className="mb-6">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="audio/*"
          multiple
          className="hidden"
        />
        <Button
          onClick={triggerFileInput}
          className="w-full cute-button bg-gradient-to-r from-pink-400 to-purple-400 border-none"
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload Music Files
        </Button>
      </div>

      {localTracks.length === 0 ? (
        <div className="text-center p-12 border-2 border-dashed border-pink-200 dark:border-pink-800 rounded-3xl bg-pink-50/50 dark:bg-pink-900/20">
          <div className="relative inline-block">
            <Music className="h-16 w-16 mx-auto mb-4 text-pink-300" />
          </div>
          <h3 className="font-medium mb-1 text-pink-600 dark:text-pink-300">No local tracks</h3>
          <p className="text-sm text-muted-foreground mb-4">Upload your music files to play them offline</p>
          <Button
            variant="outline"
            onClick={triggerFileInput}
            className="cute-button border-pink-200 dark:border-pink-800"
          >
            <Upload className="h-4 w-4 mr-2" />
            Select Files
          </Button>
        </div>
      ) : (
        <Card className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden">
          <div className="p-4 space-y-2">
            {localTracks.map((track) => (
              <div key={track.id} className="flex items-center gap-2">
                <TrackItem track={track} onSelect={() => playTrack(track)} />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveTrack(track.id)}
                  className="flex-shrink-0 hover:bg-pink-100 dark:hover:bg-pink-900/50"
                >
                  <Trash2 className="h-4 w-4 text-pink-400" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
