import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Sidebar from "@/components/layout/sidebar"
import MobileNav from "@/components/layout/mobile-nav"
import MiniPlayer from "@/components/layout/mini-player"
import { Toaster } from "@/components/ui/toaster"
import { MusicProvider } from "@/context/music-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Musify - Cute Music Player",
  description: "A smart and cute music web app that handles network connectivity gracefully",
   icons: {
    icon: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <MusicProvider>
            <div className="flex h-screen flex-col md:flex-row">
              {/* Sidebar for desktop */}
              <Sidebar className="hidden md:flex" />

              {/* Main content - added extra padding at the bottom for mini player */}
              <div className="flex-1 overflow-auto pb-36 md:pb-24">{children}</div>

              {/* Mobile navigation */}
              <MobileNav className="md:hidden" />

              {/* Mini player (fixed at bottom) */}
              <MiniPlayer />
            </div>
            <Toaster />
          </MusicProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
