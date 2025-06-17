import type { Metadata } from "next"
import ProfileComponent from "@/components/profile/profile-component"

export const metadata: Metadata = {
  title: "Musify - Your Profile",
  description: "View and manage your profile",
}

export default function ProfilePage() {
  return (
    <div className="container px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
        Your Profile
      </h1>

      <ProfileComponent />
    </div>
  )
}
