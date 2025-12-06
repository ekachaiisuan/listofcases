'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getSections() {
  return await prisma.section.findMany({
    include: { lists: true },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getSection(id: number) {
  return await prisma.section.findUnique({
    where: { id },
  })
}

export async function createSection(prevState: any, formData: FormData) {
  const sectionIdStr = formData.get('sectionId') as string
  const title = formData.get('title') as string

  if (!sectionIdStr || !title) {
    return { error: 'Please fill in all fields' }
  }

  const sectionId = parseInt(sectionIdStr)
  if (isNaN(sectionId)) {
      return { error: 'Section ID must be a number' }
  }

  try {
    await prisma.section.create({
      data: {
        sectionId,
        title,
      },
    })
  } catch (error) {
    return { error: 'Failed to create section. Section ID might already exist.' }
  }

  revalidatePath('/sections')
  redirect('/sections')
}

export async function updateSection(id: number, prevState: any, formData: FormData) {
  const sectionIdStr = formData.get('sectionId') as string
  const title = formData.get('title') as string

  if (!sectionIdStr || !title) {
    return { error: 'Please fill in all fields' }
  }

  const sectionId = parseInt(sectionIdStr)
  if (isNaN(sectionId)) {
      return { error: 'Section ID must be a number' }
  }

  try {
    await prisma.section.update({
      where: { id },
      data: {
        sectionId,
        title,
      },
    })
  } catch (error) {
    return { error: 'Failed to update section.' }
  }

  revalidatePath('/sections')
  redirect('/sections')
}

export async function deleteSection(id: number) {
  try {
    await prisma.section.delete({
      where: { id },
    })
    revalidatePath('/sections')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to delete section.' }
  }
}
