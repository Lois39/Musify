import type { Metadata } from "next"
import PlaylistComponent from "@/components/playlist/playlist-component"

export const metadata: Metadata = {
  title: "Musify - Playlist",
  description: "View and play your playlist",
}

export default function PlaylistPage({ params }: { params: { id: string } }) {
  return (
    <div className="container px-4 py-8">
      <PlaylistComponent id={params.id} />
    </div>
  )
}
