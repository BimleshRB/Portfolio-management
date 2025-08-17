import { NextResponse } from 'next/server'

let tasks = [
  { id: '1', title: 'Design Homepage', description: 'Create new homepage design', status: 'DONE', assignee: 'Alice', projectId: '1' },
  { id: '2', title: 'Implement User Authentication', description: 'Set up user login and registration', status: 'IN_PROGRESS', assignee: 'Bob', projectId: '1' },
  { id: '3', title: 'Optimize for Mobile', description: 'Ensure responsive design for mobile devices', status: 'TODO', assignee: 'Charlie', projectId: '2' },
]

export async function GET() {
  return NextResponse.json(tasks)
}

export async function POST(request: Request) {
  const body = await request.json()
  const newTask = { id: Date.now().toString(), ...body }
  tasks.push(newTask)
  return NextResponse.json(newTask)
}

