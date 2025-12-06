import ListForm from '@/app/components/ListForm'
import { getList, updateList, getAuthors, getSections } from '@/app/actions/lists'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function EditListPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [list, authors, sections] = await Promise.all([
    getList(parseInt(id)),
    getAuthors(),
    getSections(),
  ])

  if (!list) {
    notFound()
  }

  const updateListWithId = updateList.bind(null, list.id)
  
  // Transform list data for form
  const initialData = {
      titleId: list.titleId,
      content: list.content,
      authorId: list.authorId,
      sectionIds: list.sections.map(s => s.sectionId.toString())
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8">
       <div className="w-full max-w-2xl flex items-center gap-4">
          <Link href="/lists" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </Link>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-gray-900">Edit List</h1>
            <span className="text-sm text-gray-500 font-mono">#{list.titleId}</span>
          </div>
       </div>
      <ListForm 
        action={updateListWithId} 
        submitLabel="Update List" 
        authors={authors}
        sections={sections}
        initialData={initialData}
      />
    </div>
  )
}
