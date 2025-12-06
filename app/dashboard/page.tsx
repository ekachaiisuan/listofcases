import Link from 'next/link'
import { searchLists } from '@/app/actions/dashboard'
import { redirect } from 'next/navigation'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string; sort: string; order: string }>
}) {
  const { q, sort, order } = await searchParams
  const query = q || ''
  const currentSort = sort || 'createdAt'
  const currentOrder = (order === 'asc' ? 'asc' : 'desc') as 'asc' | 'desc'
  
  const lists = await searchLists(query, currentSort, currentOrder)

  async function searchAction(formData: FormData) {
    'use server'
    const searchQuery = formData.get('query')?.toString() || ''
    if (searchQuery) {
      redirect(`/dashboard?q=${encodeURIComponent(searchQuery)}`)
    } else {
      redirect('/dashboard')
    }
  }

  function SortLink({ column, label }: { column: string, label: string }) {
    const isActive = currentSort === column
    const nextOrder = isActive && currentOrder === 'desc' ? 'asc' : 'desc'
    const icon = isActive ? (currentOrder === 'asc' ? '▲' : '▼') : ''
    
    return (
      <Link 
        href={`/dashboard?q=${encodeURIComponent(query)}&sort=${column}&order=${nextOrder}`}
        className={`flex items-center gap-1 hover:text-white transition-colors ${isActive ? 'text-green-400' : ''}`}
      >
        {label} <span className="text-xs">{icon}</span>
      </Link>
    )
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="space-y-2">
           <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            สารบัญสำนวนคดี
          </h1>
           <p className="text-gray-500">ค้นหารายการ</p>
        </div>
        
        <form action={searchAction} className="flex gap-2 w-full sm:w-auto">
          <input
            type="text"
            name="query"
            defaultValue={query}
            placeholder="Search..."
            className="w-full sm:w-64 px-4 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400 transition-shadow shadow-sm"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors shadow-sm"
          >
            Search
          </button>
        </form>
      </header>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-200">
              <tr>
                <th className="px-6 py-4"><SortLink column="titleId" label="Title ID" /></th>
                <th className="px-6 py-4"><SortLink column="content" label="Content" /></th>
                <th className="px-6 py-4"><SortLink column="author" label="Author" /></th>
                <th className="px-6 py-4">Sections</th>
                <th className="px-6 py-4"><SortLink column="createdAt" label="Created At" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {lists.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-green-600 font-medium">
                    {item.titleId}
                  </td>
                  <td className="px-6 py-4 text-gray-800 max-w-xs truncate" title={item.content || ''}>
                    {item.content || <span className="text-gray-400 italic">No content</span>}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-gray-900 font-medium">{item.author.fullname}</span>
                      <span className="text-xs text-gray-500 font-mono">@{item.author.authorId}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {item.sections.map((rel) => (
                        <span key={rel.sectionId} className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-700 border border-gray-200">
                          ม.{rel.section.sectionId}
                        </span>
                      ))}
                       {item.sections.length === 0 && <span className="text-gray-400">-</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              
               {lists.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No results found {query ? `for "${query}"` : ''}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
