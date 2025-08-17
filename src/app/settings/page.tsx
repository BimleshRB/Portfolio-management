'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useNotifications } from '@/components/notification-provider'

export default function Settings() {
  const [settings, setSettings] = useState({
    email: 'john@example.com',
    notifications: true,
    theme: 'light',
  })
  const { addNotification } = useNotifications()

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // Dummy API call
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      addNotification({ message: 'Settings saved successfully', type: 'success' })
    } catch (error) {
      console.error('Error saving settings:', error)
      addNotification({ message: 'Failed to save settings', type: 'error' })
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>User Settings</CardTitle>
          <CardDescription>Manage your account settings and preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveSettings}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="notifications"
                  checked={settings.notifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, notifications: checked })}
                />
                <Label htmlFor="notifications">Enable notifications</Label>
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="theme">Theme</Label>
                <select
                  id="theme"
                  value={settings.theme}
                  onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
                  className="form-select mt-1 block w-full"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
            </div>
            <Button type="submit" className="mt-4">Save Settings</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

