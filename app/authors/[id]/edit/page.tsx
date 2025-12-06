import AuthorForm from '@/app/components/AuthorForm'
import { getAuthor, updateAuthor } from '@/app/actions/authors'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function EditAuthorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const author = await getAuthor(parseInt(id))

  if (!author) {
    notFound()
  }

  const updateAuthorWithId = updateAuthor.bind(null, author.id)

  return (
    <div className="flex flex-col items-center justify-center gap-8">
       <div className="w-full max-w-lg flex items-center gap-4">
          <Link href="/authors" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </Link>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-gray-900">Edit Author</h1>
            <span className="text-sm text-gray-500 font-mono">ID: {author.authorId}</span>
          </div>
       </div>
      <AuthorForm 
        action={updateAuthorWithId} 
        submitLabel="Update Author" 
        initialData={{
            authorId: author.authorId,
            fullname: author.fullname
        }}
      />
    </div>
  )
}
