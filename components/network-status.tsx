"use client"

import { useNetworkStatus } from "@/hooks/use-network-status"
import { Wifi, WifiOff, Heart } from "lucide-react"

export default function NetworkStatus() {
  const { isOnline } = useNetworkStatus()

  return (
    <div
      className={`flex items-center gap-2 p-3 rounded-full text-sm cute-card mb-6 ${
        isOnline
          ? "bg-green-50/80 text-green-700 dark:bg-green-900/20 dark:text-green-400 border-green-200 dark:border-green-800"
          : "bg-red-50/80 text-red-700 dark:bg-red-900/20 dark:text-red-400 border-red-200 dark:border-red-800"
      }`}
    >
      {isOnline ? (
        <>
          <Wifi className="h-4 w-4" />
          <span className="flex items-center gap-1">
            Connected to the internet
            <Heart className="h-3 w-3 text-pink-400 ml-1" fill="currentColor" />
          </span>
        </>
      ) : (
        <>
          <WifiOff className="h-4 w-4" />
          <span>You are currently offline</span>
        </>
      )}
    </div>
  )
}
