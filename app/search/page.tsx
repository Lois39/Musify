import type { Metadata } from "next"
import SearchComponent from "@/components/search/search-component"

export const metadata: Metadata = {
  title: "Musify - Search",
  description: "Search for your favorite music",
}

export default function SearchPage() {
  return (
    <div className="container px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        Search
      </h1>

      <SearchComponent />
    </div>
  )
}
