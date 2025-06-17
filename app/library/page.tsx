import type { Metadata } from "next"
import LibraryTabs from "@/components/library/library-tabs"

export const metadata: Metadata = {
  title: "Musify - Your Library",
  description: "Access your playlists, favorites, and local music",
}

export default function LibraryPage() {
  return (
    <div className="container px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        Your Library
      </h1>

      <LibraryTabs />
    </div>
  )
}
