import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  const projects = await prisma.project.findMany({
    include: {
      tasks: true,
      members: true,
    },
  })
  return NextResponse.json(projects)
}

export async function POST(request: Request) {
  const body = await request.json()
  const project = await prisma.project.create({
    data: {
      name: body.name,
      description: body.description,
      status: body.status,
    },
  })
  return NextResponse.json(project)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const project = await prisma.project.update({
    where: { id: body.id },
    data: {
      name: body.name,
      description: body.description,
      status: body.status,
    },
  })
  return NextResponse.json(project)
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) {
    return NextResponse.json({ error: 'Project ID is required' }, { status: 400 })
  }
  await prisma.project.delete({
    where: { id },
  })
  return NextResponse.json({ message: 'Project deleted successfully' })
}

