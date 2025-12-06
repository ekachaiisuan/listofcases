'use server'

import { prisma } from '@/lib/prisma'

export async function searchLists(
  query: string,
  sort: string = 'createdAt',
  order: 'asc' | 'desc' = 'desc'
) {
  const orderBy: any = {}
  
  if (sort === 'author') {
    orderBy.author = { fullname: order }
  } else if (sort === 'titleId' || sort === 'content' || sort === 'createdAt') {
    orderBy[sort] = order
  } else {
    orderBy.createdAt = 'desc'
  }

  if (!query) {
    return await prisma.list.findMany({
      include: {
        author: true,
        sections: {
          include: {
            section: true,
          },
        },
      },
      orderBy,
      take: 20, // Limit initial results
    })
  }

  const isNumber = !isNaN(parseInt(query))

  return await prisma.list.findMany({
    where: {
      OR: [
        { titleId: { contains: query, mode: 'insensitive' } },
        { content: { contains: query, mode: 'insensitive' } },
        { authorId: { contains: query, mode: 'insensitive' } },
        { author: { fullname: { contains: query, mode: 'insensitive' } } },
        // Only search sectionId if query is a number
        ...(isNumber
          ? [
              {
                sections: {
                  some: {
                    section: {
                      sectionId: parseInt(query),
                    },
                  },
                },
              },
            ]
          : []),
      ],
    },
    include: {
      author: true,
      sections: {
        include: {
          section: true,
        },
      },
    },
    orderBy,
  })
}
