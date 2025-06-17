"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Info } from "lucide-react"
import { useState } from "react"

export default function PreviewNotice() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <Card className="mb-6 border-amber-200 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-900/20">
      <CardContent className="p-4 flex items-center justify-between">
        <div className="flex items-start gap-3">
          <Info className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-medium text-amber-700 dark:text-amber-300">About Music Playback</h3>
            <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
              Due to licensing restrictions, we're using sample audio tracks for demonstration purposes. For the best
              experience, you can upload your own music files in the Library section.
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/50"
          onClick={() => setDismissed(true)}
        >
          Dismiss
        </Button>
      </CardContent>
    </Card>
  )
}
