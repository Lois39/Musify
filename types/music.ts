export interface Artist {
  id: string
  name: string
}

export interface Album {
  id: string
  title: string
  cover?: string
}

export interface Track {
  id: string
  title: string
  artist?: Artist
  album?: Album
  duration: number
  preview?: string // For Deezer API tracks
  url?: string // For local files
  file?: File // For local files
  type: "online" | "local"
}

export interface Playlist {
  id: string
  name: string
  tracks: Track[]
  coverImage?: string
}

export interface Category {
  id: string
  name: string
  coverImage: string
}
