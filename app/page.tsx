import type { Metadata } from "next"
import FeaturedSection from "@/components/home/featured-section"
import RecentlyPlayed from "@/components/home/recently-played"
import TopCategories from "@/components/home/top-categories"
import PopularTracks from "@/components/home/popular-tracks"
import NetworkStatus from "@/components/network-status"
import PreviewNotice from "@/components/preview-notice"

export const metadata: Metadata = {
  title: "Musify - Home",
  description: "Discover and enjoy your favorite music",
}

export default function Home() {
  return (
    <div className="pb-20">
      <div className="bg-gradient-to-b from-pink-100 to-white dark:from-pink-900/50 dark:to-transparent pt-8 pb-16">
        <div className="container px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Welcome to Musify
          </h1>
          <p className="text-pink-600 dark:text-pink-300 mb-6">Your cute music companion</p>

          <NetworkStatus />

          {/* Added preview notice */}
          <PreviewNotice />

          <FeaturedSection />
        </div>
      </div>

      <div className="container px-4 mt-8">
        <RecentlyPlayed />

        <TopCategories />

        <PopularTracks />
      </div>
    </div>
  )
}
