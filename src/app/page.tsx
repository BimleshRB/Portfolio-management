import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, ArrowRight, CheckCircle2, Clock, DollarSign, Users } from 'lucide-react'
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const projectData = [
  { name: 'Website Redesign', progress: 75, status: 'On Track' },
  { name: 'Mobile App Development', progress: 40, status: 'At Risk' },
  { name: 'Database Migration', progress: 90, status: 'On Track' },
  { name: 'AI Integration', progress: 20, status: 'Delayed' },
]

const taskData = [
  { name: 'Design Homepage Mockup', assignee: 'Alice', dueDate: '2023-07-15', status: 'In Progress' },
  { name: 'Implement User Authentication', assignee: 'Bob', dueDate: '2023-07-20', status: 'To Do' },
  { name: 'Write API Documentation', assignee: 'Charlie', dueDate: '2023-07-18', status: 'In Review' },
  { name: 'Set Up CI/CD Pipeline', assignee: 'David', dueDate: '2023-07-22', status: 'Done' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Tasks</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">573</div>
            <p className="text-xs text-muted-foreground">+201 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-muted-foreground">+4 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Project Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {projectData.map((project, index) => (
                <div key={index} className="flex items-center">
                  <div className="ml-4 space-y-1 flex-1">
                    <p className="text-sm font-medium leading-none">{project.name}</p>
                    <div className="flex items-center pt-2">
                      <Progress value={project.progress} className="h-2 flex-1" />
                      <span className="ml-2 text-sm text-muted-foreground">{project.progress}%</span>
                    </div>
                  </div>
                  <div className={`ml-auto font-medium ${
                    project.status === 'On Track' ? 'text-green-500' :
                    project.status === 'At Risk' ? 'text-yellow-500' : 'text-red-500'
                  }`}>
                    {project.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Recent Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {taskData.map((task, index) => (
                <div key={index} className="flex items-center">
                  <div className="ml-4 space-y-1 flex-1">
                    <p className="text-sm font-medium leading-none">{task.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Assigned to {task.assignee} · Due {task.dueDate}
                    </p>
                  </div>
                  <div className={`ml-auto font-medium ${
                    task.status === 'Done' ? 'text-green-500' :
                    task.status === 'In Progress' ? 'text-blue-500' :
                    task.status === 'In Review' ? 'text-yellow-500' : 'text-gray-500'
                  }`}>
                    {task.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="flex justify-end">
        <Link href="/projects">
          <Button>
            View All Projects
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}

