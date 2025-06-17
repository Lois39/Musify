"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Home, Search, Library, Heart, PlusCircle, User, Settings, Music4 } from "lucide-react"
import { useMusic } from "@/context/music-context"

interface SidebarProps {
  className?: string
}

export default function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const { playlists } = useMusic()

  const routes = [
    {
      label: "Home",
      icon: Home,
      href: "/",
      active: pathname === "/",
    },
    {
      label: "Search",
      icon: Search,
      href: "/search",
      active: pathname === "/search",
    },
    {
      label: "Your Library",
      icon: Library,
      href: "/library",
      active: pathname === "/library",
    },
    {
      label: "Profile",
      icon: User,
      href: "/profile",
      active: pathname === "/profile",
    },
    {
      label: "Settings",
      icon: Settings,
      href: "/settings",
      active: pathname === "/settings",
    },
  ]

  return (
    <div
      className={cn(
        "w-64 flex-shrink-0 flex flex-col h-full border-r border-pink-200 dark:border-pink-800 bg-white/80 dark:bg-pink-950/30 backdrop-blur-sm",
        className,
      )}
    >
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <Music4 className="h-8 w-8 text-pink-400" />
          <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Musify
          </span>
        </Link>

        <div className="space-y-1">
          {routes.map((route) => (
            <Link href={route.href} key={route.href}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start rounded-xl font-normal",
                  route.active
                    ? "bg-pink-100 text-pink-600 dark:bg-pink-900/50 dark:text-pink-300"
                    : "hover:bg-pink-50 dark:hover:bg-pink-900/30",
                )}
              >
                <route.icon className="h-5 w-5 mr-3" />
                {route.label}
              </Button>
            </Link>
          ))}
        </div>
      </div>

      <div className="px-6 mt-4">
        <h3 className="text-sm font-medium mb-2 text-pink-600 dark:text-pink-300 flex items-center">
          <Heart className="h-4 w-4 mr-2 text-pink-400" fill="currentColor" />
          Your Playlists
        </h3>

        <div className="space-y-1 max-h-60 overflow-y-auto pr-2">
          {playlists.map((playlist) => (
            <Link href={`/playlist/${playlist.id}`} key={playlist.id}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start rounded-xl font-normal text-sm",
                  pathname === `/playlist/${playlist.id}`
                    ? "bg-pink-100 text-pink-600 dark:bg-pink-900/50 dark:text-pink-300"
                    : "hover:bg-pink-50 dark:hover:bg-pink-900/30",
                )}
              >
                {playlist.name}
              </Button>
            </Link>
          ))}
        </div>

        <Button
          variant="ghost"
          className="w-full justify-start mt-2 rounded-xl font-normal text-sm hover:bg-pink-50 dark:hover:bg-pink-900/30"
        >
          <PlusCircle className="h-4 w-4 mr-2 text-pink-400" />
          Create Playlist
        </Button>
      </div>

      <div className="mt-auto p-6">
        <div className="p-4 rounded-xl bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/50 dark:to-purple-900/50 text-center">
          <p className="text-sm font-medium text-pink-600 dark:text-pink-300">Enjoying Musify?</p>
          <p className="text-xs text-pink-500 dark:text-pink-400 mt-1">Share with your friends!</p>
        </div>
      </div>
    </div>
  )
}
