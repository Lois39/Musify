import type { Metadata } from "next"
import SettingsComponent from "@/components/settings/settings-component"

export const metadata: Metadata = {
  title: "Musify - Settings",
  description: "Customize your Musify experience",
}

export default function SettingsPage() {
  return (
    <div className="container px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        Settings
      </h1>

      <SettingsComponent />
    </div>
  )
}
