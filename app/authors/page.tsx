import Link from 'next/link'
import { getAuthors, deleteAuthor } from '@/app/actions/authors'
import { revalidatePath } from 'next/cache'

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Authors</h1>
          <p className="text-gray-500">Manage your authors here.</p>
        </div>
        <Link
          href="/authors/new"
          className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          + Create New
        </Link>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {authors.map((author) => (
          <div key={author.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                {author.fullname.charAt(0)}
              </div>
              <div className="flex gap-2">
                 <Link
                  href={`/authors/${author.id}/edit`}
                  className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
                </Link>
                <form
                  action={async () => {
                    'use server'
                    await deleteAuthor(author.id)
                  }}
                >
                  <button
                    type="submit"
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                     <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                  </button>
                </form>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-1">{author.fullname}</h3>
            <p className="text-sm text-gray-500 font-mono mb-4">ID: {author.authorId}</p>
            
            <div className="pt-4 border-t border-gray-100 flex justify-between text-sm text-gray-500">
               <span>Lists: {author.lists.length}</span>
               <span>Joined: {new Date(author.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}

        {authors.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            No authors found. Create one to get started.
          </div>
        )}
      </div>
    </div>
  )
}
