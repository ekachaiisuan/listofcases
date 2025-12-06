'use client'

import { useActionState } from 'react' // or useFormState pending React version support in this env
import { startTransition } from 'react'

// Define the action type
type ActionState = {
  error?: string
}

type AuthorFormProps = {
  action: (state: ActionState, payload: FormData) => Promise<ActionState | void> 
  initialData?: {
    authorId: string
    fullname: string
  }
  submitLabel: string
}

export default function AuthorForm({ action, initialData, submitLabel }: AuthorFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (previousState: ActionState, formData: FormData) => {
        return await action(previousState, formData) as ActionState
    },
    { error: '' }
  )

  return (
    <form action={formAction} className="space-y-6 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm max-w-lg w-full">
      <div className="space-y-2">
        <label htmlFor="authorId" className="block text-sm font-medium text-gray-700">
          Author ID
        </label>
        <input
          type="text"
          id="authorId"
          name="authorId"
          defaultValue={initialData?.authorId}
          required
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-all font-mono"
          placeholder="e.g. jdoe_01"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="fullname" className="block text-sm font-medium text-gray-700">
          Full Name
        </label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          defaultValue={initialData?.fullname}
          required
          className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-all"
          placeholder="John Doe"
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
        className="w-full py-3 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5 active:translate-y-0"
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
