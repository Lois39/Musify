"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { useToast } from "@/components/ui/use-toast"

export default function SettingsComponent() {
  const [autoPlay, setAutoPlay] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [quality, setQuality] = useState("high")
  const [volume, setVolume] = useState(80)
  const { toast } = useToast()

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated.",
    })
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="rounded-2xl border-pink-200 dark:border-pink-800">
        <CardHeader>
          <CardTitle className="text-pink-600 dark:text-pink-300">Playback Settings</CardTitle>
          <CardDescription>Configure how your music plays</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="autoplay" className="text-pink-600 dark:text-pink-300">
                AutoPlay
              </Label>
              <p className="text-sm text-muted-foreground">Automatically play music when you select a track</p>
            </div>
            <Switch id="autoplay" checked={autoPlay} onCheckedChange={setAutoPlay} />
          </div>

          <div>
            <Label htmlFor="volume" className="text-pink-600 dark:text-pink-300">
              Default Volume
            </Label>
            <div className="flex items-center gap-4 mt-2">
              <Slider
                id="volume"
                value={[volume]}
                max={100}
                step={1}
                onValueChange={(value) => setVolume(value[0])}
                className="flex-1"
              />
              <span className="w-12 text-center text-muted-foreground">{volume}%</span>
            </div>
          </div>

          <div>
            <Label htmlFor="quality" className="text-pink-600 dark:text-pink-300">
              Streaming Quality
            </Label>
            <Select value={quality} onValueChange={setQuality}>
              <SelectTrigger id="quality" className="mt-2 cute-input">
                <SelectValue placeholder="Select quality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low (64 kbps)</SelectItem>
                <SelectItem value="medium">Medium (128 kbps)</SelectItem>
                <SelectItem value="high">High (256 kbps)</SelectItem>
                <SelectItem value="ultra">Ultra (320 kbps)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">Higher quality uses more data</p>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-pink-200 dark:border-pink-800">
        <CardHeader>
          <CardTitle className="text-pink-600 dark:text-pink-300">App Settings</CardTitle>
          <CardDescription>Customize your app experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="darkmode" className="text-pink-600 dark:text-pink-300">
                Dark Mode
              </Label>
              <p className="text-sm text-muted-foreground">Use dark theme for the app</p>
            </div>
            <Switch id="darkmode" checked={darkMode} onCheckedChange={setDarkMode} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="notifications" className="text-pink-600 dark:text-pink-300">
                Notifications
              </Label>
              <p className="text-sm text-muted-foreground">Receive notifications about new music and features</p>
            </div>
            <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-pink-200 dark:border-pink-800">
        <CardHeader>
          <CardTitle className="text-pink-600 dark:text-pink-300">Account Settings</CardTitle>
          <CardDescription>Manage your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-pink-600 dark:text-pink-300">Email</Label>
            <p className="text-sm text-muted-foreground">music.lover@example.com</p>
          </div>

          <div>
            <Label className="text-pink-600 dark:text-pink-300">Account Type</Label>
            <p className="text-sm text-muted-foreground">Free Account</p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
              Change Password
            </Button>

            <Button
              variant="outline"
              className="rounded-full border-pink-200 dark:border-pink-800 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline" className="rounded-full border-pink-200 dark:border-pink-800">
          Reset to Defaults
        </Button>

        <Button onClick={handleSave} className="rounded-full bg-gradient-to-r from-pink-400 to-purple-400 border-none">
          Save Changes
        </Button>
      </div>
    </div>
  )
}
