import { NextResponse } from 'next/server'

const projectStats = [
  { name: 'Project A', tasksCompleted: 23, hoursLogged: 120 },
  { name: 'Project B', tasksCompleted: 18, hoursLogged: 95 },
  { name: 'Project C', tasksCompleted: 31, hoursLogged: 150 },
  { name: 'Project D', tasksCompleted: 15, hoursLogged: 80 },
]

export async function GET() {
  return NextResponse.json(projectStats)
}

