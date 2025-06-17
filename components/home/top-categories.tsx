"use client"

import Link from "next/link"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Card } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TopCategories() {
  // Sample categories (would normally come from an API)
  const categories = [
    { id: "pop", name: "Pop", coverImage: "/images/category-pop.png" },
    { id: "rock", name: "Rock", coverImage: "/images/category-rock.png" },
    { id: "hiphop", name: "Hip Hop", coverImage: "/images/category-hiphop.png" },
    { id: "electronic", name: "Electronic", coverImage: "/images/category-electronic.png" },
    { id: "kpop", name: "K-Pop", coverImage: "/images/category-kpop.png" },
    { id: "indie", name: "Indie", coverImage: "/images/category-indie.png" },
  ]

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-pink-600 dark:text-pink-300 flex items-center">
          <Sparkles className="h-5 w-5 mr-2 text-pink-400" />
          Browse Categories
        </h2>
        <Button variant="link" className="text-pink-400">
          See All
        </Button>
      </div>

      <ScrollArea className="w-full whitespace-nowrap pb-4">
        <div className="flex gap-4">
          {categories.map((category) => (
            <Link href={`/category/${category.id}`} key={category.id} className="block w-[150px] flex-shrink-0">
              <Card className="rounded-2xl border-pink-200 dark:border-pink-800 overflow-hidden hover:shadow-md transition-shadow">
                <div className="w-full h-[150px] bg-pink-100 dark:bg-pink-900 relative">
                  <img
                    src={category.coverImage || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                    <h3 className="text-white font-medium p-3">{category.name}</h3>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}
