'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getLists() {
  return await prisma.list.findMany({
    include: {
      author: true,
      sections: {
        include: {
          section: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getList(id: number) {
  return await prisma.list.findUnique({
    where: { id },
    include: {
      author: true,
      sections: {
        include: {
          section: true,
        },
      },
    },
  })
}

export async function getAuthors() {
  return await prisma.author.findMany({
    orderBy: { fullname: 'asc' },
  })
}

export async function getSections() {
  return await prisma.section.findMany({
    orderBy: { sectionId: 'asc' },
  })
}

export async function createList(prevState: any, formData: FormData) {
  const titleId = formData.get('titleId') as string
  const content = formData.get('content') as string
  const authorId = formData.get('authorId') as string
  const sectionsJson = formData.get('sections') as string

  if (!titleId || !authorId) {
    return { error: 'Please fill in required fields (Title ID, Author)' }
  }

  let sectionIds: number[] = []
  try {
    if (sectionsJson) {
        // Expecting a JSON string of sectionIds e.g. "101,102" or JSON array
        // The MultiSelect might simply post multiple values if using native form submission, 
        // but since we will use a client component leveraging a hidden input or similar for the array, 
        // let's assume it sends a comma-separated string or a JSON string.
        // Actually, for robust handling with the MultiSelect component we made:
        // We likely need to append hidden inputs for each selected value OR a single hidden input with JSON.
        // Let's assume a single hidden input with comma separated values or JSON.
        if (sectionsJson.startsWith('[')) {
             sectionIds = JSON.parse(sectionsJson).map(Number)
        } else {
             sectionIds = sectionsJson.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n))
        }
    }
  } catch (e) {
      console.error("Failed to parse sections", e)
  }

  try {
    await prisma.list.create({
      data: {
        titleId,
        content,
        author: {
            connect: { authorId: authorId }
        },
        sections: {
            create: sectionIds.map(sid => ({
                section: {
                    connect: { sectionId: sid }
                }
            }))
        }
      },
    })
  } catch (error) {
    console.error(error)
    return { error: 'Failed to create list. Title ID might already exist.' }
  }

  revalidatePath('/lists')
  redirect('/lists')
}

export async function updateList(id: number, prevState: any, formData: FormData) {
  const titleId = formData.get('titleId') as string
  const content = formData.get('content') as string
  const authorId = formData.get('authorId') as string
  const sectionsJson = formData.get('sections') as string

  if (!titleId || !authorId) {
    return { error: 'Please fill in required fields' }
  }

  let sectionIds: number[] = []
  try {
    if (sectionsJson) {
         if (sectionsJson.startsWith('[')) {
             sectionIds = JSON.parse(sectionsJson).map(Number)
        } else {
             sectionIds = sectionsJson.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n))
        }
    }
  } catch (e) { console.error(e) }

  try {
    // Transactional update for many-to-many
    await prisma.$transaction(async (tx) => {
        // 1. Update basic fields
        await tx.list.update({
            where: { id },
            data: {
                titleId,
                content,
                author: {
                    connect: { authorId: authorId }
                }
            }
        })

        // 2. Sync sections (Delete all existing relationships for this list, then create new ones)
        // This is the simplest strategy for "replace all".
        await tx.listSection.deleteMany({
            where: { listId: id }
        })

        if (sectionIds.length > 0) {
            await tx.listSection.createMany({
                data: sectionIds.map(sid => ({
                    listId: id,
                    sectionId: sid
                }))
            })
        }
    })

  } catch (error) {
    console.error(error)
    return { error: 'Failed to update list.' }
  }

  revalidatePath('/lists')
  redirect('/lists')
}

export async function deleteList(id: number) {
  try {
    await prisma.list.delete({
      where: { id },
    })
    revalidatePath('/lists')
    return { success: true }
  } catch (error) {
    return { error: 'Failed to delete list.' }
  }
}
