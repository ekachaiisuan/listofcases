'use client'

import { useActionState } from 'react'

type ActionState = {
  error?: string
}

type SectionFormProps = {
  action: (state: ActionState, payload: FormData) => Promise<ActionState | void>
  initialData?: {
    sectionId: number
    title: string
  }
  submitLabel: string
}

export default function SectionForm({ action, initialData, submitLabel }: SectionFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (previousState: ActionState, formData: FormData) => {
        return await action(previousState, formData) as ActionState
    },
    { error: '' }
  )

  return (
    <form action={formAction} className="space-y-6 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm max-w-lg w-full">
      <div className="space-y-2">
        <label htmlFor="sectionId" className="block text-sm font-medium text-gray-700">
          Section ID
        </label>
        <input
          type="number"
          id="sectionId"
          name="sectionId"
          defaultValue={initialData?.sectionId}
          required
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-all font-mono"
          placeholder="e.g. 101"
        />
        <p className="text-xs text-gray-500">Must be a unique number</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={initialData?.title}
          required
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-all"
          placeholder="e.g. Introduction"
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
        className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5 active:translate-y-0"
      >
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </span>
        ) : (
          submitLabel
        )}
      </button>
    </form>
  )
}
