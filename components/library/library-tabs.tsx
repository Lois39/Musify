"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Music, ListMusic } from "lucide-react"
import Playlists from "@/components/library/playlists"
import Favorites from "@/components/library/favorites"
import LocalFiles from "@/components/library/local-files"

export default function LibraryTabs() {
  return (
    <Tabs defaultValue="playlists">
      <TabsList className="mb-6 bg-pink-100 dark:bg-pink-900/50 p-1 rounded-full w-full max-w-md mx-auto">
        <TabsTrigger
          value="playlists"
          className="flex-1 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
        >
          <div className="flex items-center gap-2">
            <ListMusic className="h-4 w-4" />
            <span>Playlists</span>
          </div>
        </TabsTrigger>
        <TabsTrigger
          value="favorites"
          className="flex-1 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
        >
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4" />
            <span>Favorites</span>
          </div>
        </TabsTrigger>
        <TabsTrigger
          value="local"
          className="flex-1 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
        >
          <div className="flex items-center gap-2">
            <Music className="h-4 w-4" />
            <span>Local Files</span>
          </div>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="playlists">
        <Playlists />
      </TabsContent>

      <TabsContent value="favorites">
        <Favorites />
      </TabsContent>

      <TabsContent value="local">
        <LocalFiles />
      </TabsContent>
    </Tabs>
  )
}
