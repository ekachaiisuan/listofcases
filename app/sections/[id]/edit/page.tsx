import SectionForm from '@/app/components/SectionForm'
import { getSection, updateSection } from '@/app/actions/sections'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function EditSectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const section = await getSection(parseInt(id))

  if (!section) {
    notFound()
  }

  const updateSectionWithId = updateSection.bind(null, section.id)

  return (
    <div className="flex flex-col items-center justify-center gap-8">
       <div className="w-full max-w-lg flex items-center gap-4">
          <Link href="/sections" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </Link>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-gray-900">Edit Section</h1>
            <span className="text-sm text-gray-500 font-mono">#{section.sectionId}</span>
          </div>
       </div>
      <SectionForm 
        action={updateSectionWithId} 
        submitLabel="Update Section" 
        initialData={{
            sectionId: section.sectionId,
            title: section.title
        }}
      />
    </div>
  )
}
