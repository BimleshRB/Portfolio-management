import { NextResponse } from 'next/server'

let userSettings = {
  email: 'john@example.com',
  notifications: true,
  theme: 'light',
}

export async function GET() {
  return NextResponse.json(userSettings)
}

export async function PUT(request: Request) {
  const body = await request.json()
  userSettings = { ...userSettings, ...body }
  return NextResponse.json(userSettings)
}

