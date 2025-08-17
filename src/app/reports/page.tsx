'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useNotifications } from '@/components/notification-provider'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'

type ProjectStats = {
  name: string
  tasksCompleted: number
  hoursLogged: number
}

export default function Reports() {
  const [projectStats, setProjectStats] = useState<ProjectStats[]>([])
  const { addNotification } = useNotifications()

  useEffect(() => {
    fetchProjectStats()
  }, [])

  const fetchProjectStats = async () => {
    try {
      // Dummy API call
      const response = await fetch('/api/reports/project-stats')
      const data = await response.json()
      setProjectStats(data)
    } catch (error) {
      console.error('Error fetching project stats:', error)
      addNotification({ message: 'Failed to fetch project statistics', type: 'error' })
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Reports</h1>
      <Card>
        <CardHeader>
          <CardTitle>Project Statistics</CardTitle>
          <CardDescription>Overview of tasks completed and hours logged per project</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={projectStats}>
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
              <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
              <Tooltip />
              <Bar yAxisId="left" dataKey="tasksCompleted" fill="#8884d8" name="Tasks Completed" />
              <Bar yAxisId="right" dataKey="hoursLogged" fill="#82ca9d" name="Hours Logged" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      {/* Add more report cards here */}
    </div>
  )
}

