'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, Users } from 'lucide-react'

type Project = {
  id: string
  name: string
  description: string
  status: 'ACTIVE' | 'COMPLETED' | 'ON_HOLD'
  progress: number
  tasks: Task[]
  dueDate: string
  teamSize: number
}

type Task = {
  id: string
  title: string
  description: string
  status: 'TODO' | 'IN_PROGRESS' | 'DONE'
  assignee: string
}

export default function ProjectDetail() {
  const params = useParams()
  const [project, setProject] = useState<Project | null>(null)

  useEffect(() => {
    fetchProject()
  }, [])

  const fetchProject = async () => {
    // In a real application, this would be an API call
    const mockProject: Project = {
      id: '1',
      name: 'Website Redesign',
      description: 'Complete overhaul of the company website to improve user experience and conversion rates.',
      status: 'ACTIVE',
      progress: 75,
      tasks: [
        { id: '1', title: 'Design Homepage', description: 'Create new homepage design', status: 'DONE', assignee: 'Alice' },
        { id: '2', title: 'Implement User Authentication', description: 'Set up user login and registration', status: 'IN_PROGRESS', assignee: 'Bob' },
        { id: '3', title: 'Optimize for Mobile', description: 'Ensure responsive design for mobile devices', status: 'TODO', assignee: 'Charlie' },
      ],
      dueDate: '2023-12-31',
      teamSize: 5
    }
    setProject(mockProject)
  }

  if (!project) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{project.name}</h1>
        <Badge variant={project.status === 'ACTIVE' ? 'default' : project.status === 'COMPLETED' ? 'secondary' : 'destructive'}>
          {project.status.toLowerCase()}
        </Badge>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Project Overview</CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" />
              Due: {project.dueDate}
            </div>
            <div className="flex items-center">
              <Users className="mr-2 h-4 w-4" />
              Team Size: {project.teamSize}
            </div>
            <div className="flex items-center">
              <Clock className="mr-2 h-4 w-4" />
              Tasks: {project.tasks.length}
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>
        </CardContent>
      </Card>
      <Tabs defaultValue="tasks">
        <TabsList>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
        </TabsList>
        <TabsContent value="tasks">
          <Card>
            <CardHeader>
              <CardTitle>Project Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {project.tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">{task.title}</h3>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge variant={
                        task.status === 'DONE' ? 'secondary' :
                        task.status === 'IN_PROGRESS' ? 'default' : 'outline'
                      }>
                        {task.status}
                      </Badge>
                      <span className="text-sm">{task.assignee}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="team">
          <Card>
            <CardHeader>
              <CardTitle>Project Team</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Team members would be listed here */}
              <p>Team members information would be displayed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="files">
          <Card>
            <CardHeader>
              <CardTitle>Project Files</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Project files would be listed here */}
              <p>Project files and documents would be listed here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

