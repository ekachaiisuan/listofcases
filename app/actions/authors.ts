'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getAuthors() {
  return await prisma.author.findMany({
    include: { lists: true },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getAuthor(id: number) {
  return await prisma.author.findUnique({
    where: { id },
  })
}

export async function createAuthor(prevState: any, formData: FormData) {
  const authorId = formData.get('authorId') as string
  const fullname = formData.get('fullname') as string

  if (!authorId || !fullname) {
    return { error: 'Please fill in all fields' }
  }

  try {
    await prisma.author.create({
      data: {
        authorId,
        fullname,
      },
    })
  } catch (error) {
    return { error: 'Failed to create author. Author ID might already exist.' }
  }

  revalidatePath('/authors')
  redirect('/authors')
}

export async function updateAuthor(id: number, prevState: any, formData: FormData) {
  const authorId = formData.get('authorId') as string
  const fullname = formData.get('fullname') as string

  if (!authorId || !fullname) {
    return { error: 'Please fill in all fields' }
  }

  try {
    await prisma.author.update({
      where: { id },
      data: {
        authorId,
        fullname,
      },
    })
  } catch (error) {
    return { error: 'Failed to update author.' }
  }

  revalidatePath('/authors')
  redirect('/authors')
}

export async function deleteAuthor(id: number) {
  try {
    await prisma.author.delete({
      where: { id },
    })
    revalidatePath('/authors')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to delete author.' }
  }
}
