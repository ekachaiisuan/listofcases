import SectionForm from '../../components/SectionForm'
import { createSection } from '@/app/actions/sections'
import Link from 'next/link'

export default function NewSectionPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-8">
       <div className="w-full max-w-lg flex items-center gap-4">
          <Link href="/sections" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Create New Section</h1>
       </div>
      <SectionForm action={createSection} submitLabel="Create Section" />
    </div>
  )
}
