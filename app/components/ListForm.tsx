'use client'

import { useActionState, useState } from 'react'
import { MultiSelect } from '@/components/ui/multi-select'


type Author = {
  id: number
  authorId: string
  fullname: string
}

type Section = {
  id: number
  sectionId: number
  title: string
}

type ActionState = {
  error?: string
}

type ListFormProps = {
  action: (state: ActionState, payload: FormData) => Promise<ActionState | void> 
  authors: Author[]
  sections: Section[]
  initialData?: {
    titleId: string
    content: string | null
    authorId: string
    sectionIds: string[] // strings of sectionId numbers
  }
  submitLabel: string
}

export default function ListForm({ action, authors, sections, initialData, submitLabel }: ListFormProps) {
  const [selectedSections, setSelectedSections] = useState<string[]>(initialData?.sectionIds || [])
  
  const [state, formAction, isPending] = useActionState(
    async (previousState: ActionState, formData: FormData) => {
        // Append the multiselect data to formData
        formData.append('sections', JSON.stringify(selectedSections))
        return await action(previousState, formData) as ActionState
    },
    { error: '' }
  )

  const sectionOptions = sections.map(s => ({
    label: `ม.${s.sectionId}: ${s.title}`,
    value: s.sectionId.toString()
  }))

  return (
    <form action={formAction} className="space-y-6 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm max-w-2xl w-full">
      <div className="space-y-2">
        <label htmlFor="titleId" className="block text-sm font-medium text-gray-700">
          Title ID
        </label>
        <input
          type="text"
          id="titleId"
          name="titleId"
          defaultValue={initialData?.titleId}
          required
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-all font-mono"
          placeholder="e.g. LIST_001"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="authorId" className="block text-sm font-medium text-gray-700">
          Author
        </label>
        <select
          id="authorId"
          name="authorId"
          defaultValue={initialData?.authorId}
          required
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-all appearance-none"
        >
          <option value="" disabled className="bg-white">Select an Author</option>
          {authors.map((author) => (
            <option key={author.id} value={author.authorId} className="bg-white">
              {author.fullname} (@{author.authorId})
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
         <label className="block text-sm font-medium text-gray-700">
          Sections (Multi-select)
        </label>
        <MultiSelect
          options={sectionOptions}
          selected={selectedSections}
          onChange={setSelectedSections}
          placeholder="Select sections..."
          className="bg-white border-gray-300"
        />
        {/* Helper input to ensure we submit empty if cleared, handled by append, but visual feedback is good */}
        <p className="text-xs text-gray-500">Selected: {selectedSections.length}</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="content" className="block text-sm font-medium text-gray-700">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          defaultValue={initialData?.content || ''}
          rows={6}
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-all resize-y"
          placeholder="Enter the content details here..."
        />
      </div>

      {state?.error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {state.error}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3 px-6 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5 active:translate-y-0"
      >
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Saving...
          </span>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  )
}
