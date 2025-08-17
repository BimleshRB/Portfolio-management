'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useNotifications } from '@/components/notification-provider'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type TeamMember = {
  id: string
  name: string
  email: string
  role: string
  avatar: string
}

export default function Team() {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [newMember, setNewMember] = useState<Omit<TeamMember, 'id' | 'avatar'>>({
    name: '',
    email: '',
    role: ''
  })
  const { addNotification } = useNotifications()

  useEffect(() => {
    fetchTeam()
  }, [])

  const fetchTeam = async () => {
    try {
      // Dummy API call
      const response = await fetch('/api/team')
      const data = await response.json()
      setTeam(data)
    } catch (error) {
      console.error('Error fetching team:', error)
      addNotification({ message: 'Failed to fetch team members', type: 'error' })
    }
  }

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // Dummy API call
      const response = await fetch('/api/team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMember),
      })
      const createdMember = await response.json()
      setTeam([...team, createdMember])
      setNewMember({
        name: '',
        email: '',
        role: ''
      })
      addNotification({ message: 'Team member added successfully', type: 'success' })
    } catch (error) {
      console.error('Error adding team member:', error)
      addNotification({ message: 'Failed to add team member', type: 'error' })
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Team</h1>
      <Card>
        <CardHeader>
          <CardTitle>Add New Team Member</CardTitle>
          <CardDescription>Invite a new member to your team</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddMember}>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="role">Role</Label>
                <Select
                  value={newMember.role}
                  onValueChange={(value) => setNewMember({ ...newMember, role: value })}
                >
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent position="popper">
                    <SelectItem value="ADMIN">Admin</SelectItem>
                    <SelectItem value="MANAGER">Manager</SelectItem>
                    <SelectItem value="MEMBER">Member</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" className="mt-4">Add Member</Button>
          </form>
        </CardContent>
      </Card>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {team.map((member) => (
          <Card key={member.id}>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Avatar>
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <span>{member.name}</span>
              </CardTitle>
              <CardDescription>{member.email}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Role: {member.role}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">Edit</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

