import { NextResponse } from 'next/server'

let team = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'ADMIN', avatar: '/avatars/01.png' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'MANAGER', avatar: '/avatars/02.png' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'MEMBER', avatar: '/avatars/03.png' },
]

export async function GET() {
  return NextResponse.json(team)
}

export async function POST(request: Request) {
  const body = await request.json()
  const newMember = { id: Date.now().toString(), ...body, avatar: `/avatars/0${team.length + 1}.png` }
  team.push(newMember)
  return NextResponse.json(newMember)
}

