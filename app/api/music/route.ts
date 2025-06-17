import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
  }

  try {
    const response = await fetch(`https://api.deezer.com/search?q=${encodeURIComponent(query)}`)

    if (!response.ok) {
      throw new Error(`Deezer API responded with status: ${response.status}`)
    }

    const data = await response.json()

    // Add a note about preview limitations
    return NextResponse.json({
      ...data,
      note: "Due to music licensing restrictions, only 30-second previews are available through the API.",
    })
  } catch (error) {
    console.error("Error fetching from Deezer:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch from music API",
        // Return mock data for fallback
        data: getMockTracks(query),
        note: "Due to music licensing restrictions, only 30-second previews are available through the API.",
      },
      { status: 500 },
    )
  }
}

// Provide mock data when the API is unavailable
function getMockTracks(query: string) {
  return {
    data: [
      {
        id: "mock1",
        title: "Sample Track 1",
        artist: { id: "artist1", name: "Sample Artist" },
        album: { id: "album1", title: "Sample Album", cover_medium: "/placeholder.svg?height=250&width=250" },
        duration: 180,
        preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-0.mp3",
      },
      {
        id: "mock2",
        title: "Sample Track 2",
        artist: { id: "artist1", name: "Sample Artist" },
        album: { id: "album1", title: "Sample Album", cover_medium: "/placeholder.svg?height=250&width=250" },
        duration: 240,
        preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-1.mp3",
      },
      {
        id: "mock3",
        title: `${query} - Demo Track`,
        artist: { id: "artist2", name: "Demo Artist" },
        album: { id: "album2", title: "Demo Album", cover_medium: "/placeholder.svg?height=250&width=250" },
        duration: 210,
        preview: "https://audio-samples.github.io/samples/mp3/blizzard_biased/sample-2.mp3",
      },
    ],
  }
}
