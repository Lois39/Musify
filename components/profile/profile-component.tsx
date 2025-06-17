"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Settings, LogOut, Music, Heart } from "lucide-react"
import { useMusic } from "@/context/music-context"

export default function ProfileComponent() {
  const { recentlyPlayed } = useMusic()

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="rounded-3xl border-pink-200 dark:border-pink-800 overflow-hidden mb-8 bg-white/80 dark:bg-pink-950/30 backdrop-blur-sm">
        <div className="h-32 bg-gradient-to-r from-pink-400 to-purple-400" />
        <CardContent className="pt-0">
          <div className="flex flex-col md:flex-row gap-6 items-center md:items-end -mt-12">
            <Avatar className="h-24 w-24 border-4 border-white dark:border-pink-950 shadow-lg">
              <AvatarImage src="/images/profile.png" alt="User" />
              <AvatarFallback className="bg-pink-200 dark:bg-pink-800 text-pink-600 dark:text-pink-300 text-xl">
                U
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-pink-600 dark:text-pink-300">Music Lover</h2>
              <p className="text-muted-foreground">music.lover@example.com</p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
                <Settings className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>

              <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center p-4 bg-pink-50 dark:bg-pink-900/20 rounded-2xl">
              <p className="text-2xl font-bold text-pink-500">{recentlyPlayed.length}</p>
              <p className="text-sm text-muted-foreground">Recently Played</p>
            </div>

            <div className="text-center p-4 bg-pink-50 dark:bg-pink-900/20 rounded-2xl">
              <p className="text-2xl font-bold text-pink-500">3</p>
              <p className="text-sm text-muted-foreground">Playlists</p>
            </div>

            <div className="text-center p-4 bg-pink-50 dark:bg-pink-900/20 rounded-2xl">
              <p className="text-2xl font-bold text-pink-500">12</p>
              <p className="text-sm text-muted-foreground">Favorites</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="activity">
        <TabsList className="mb-6 bg-pink-100 dark:bg-pink-900/50 p-1 rounded-full w-full max-w-md mx-auto">
          <TabsTrigger
            value="activity"
            className="flex-1 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
          >
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Activity</span>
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
            value="playlists"
            className="flex-1 rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-400 data-[state=active]:to-purple-400 data-[state=active]:text-white"
          >
            <div className="flex items-center gap-2">
              <Music className="h-4 w-4" />
              <span>Playlists</span>
            </div>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="activity">
          <Card className="rounded-2xl border-pink-200 dark:border-pink-800">
            <CardHeader>
              <CardTitle className="text-pink-600 dark:text-pink-300">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentlyPlayed.length > 0 ? (
                  recentlyPlayed.slice(0, 5).map((track, index) => (
                    <div
                      key={`${track.id}-${index}`}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-pink-50 dark:hover:bg-pink-900/20"
                    >
                      <div className="w-10 h-10 rounded-lg bg-pink-100 dark:bg-pink-900 overflow-hidden">
                        {track.album?.cover ? (
                          <img
                            src={track.album.cover || "/placeholder.svg"}
                            alt={track.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-pink-300">🎵</div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate text-pink-600 dark:text-pink-300">{track.title}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {track.artist?.name || "Unknown Artist"}
                        </p>
                      </div>

                      <div className="text-xs text-muted-foreground">
                        {index === 0
                          ? "Just now"
                          : index === 1
                            ? "5m ago"
                            : index === 2
                              ? "15m ago"
                              : index === 3
                                ? "1h ago"
                                : "2h ago"}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center p-6 text-muted-foreground">
                    No recent activity. Start playing some music!
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="favorites">
          <Card className="rounded-2xl border-pink-200 dark:border-pink-800">
            <CardHeader>
              <CardTitle className="text-pink-600 dark:text-pink-300">Your Favorites</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center p-6 text-muted-foreground">Your favorite tracks will appear here.</div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="playlists">
          <Card className="rounded-2xl border-pink-200 dark:border-pink-800">
            <CardHeader>
              <CardTitle className="text-pink-600 dark:text-pink-300">Your Playlists</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center p-6 text-muted-foreground">Your playlists will appear here.</div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
