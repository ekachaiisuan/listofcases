import Link from 'next/link'
import { getLists, deleteList } from '@/app/actions/lists'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export default async function ListsPage() {
  const lists = await getLists()

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">สารบัญคดี</h1>
          <p className="text-gray-500">จัดการข้อมูลสารบัญคดี</p>
        </div>
        <Link
          href="/lists/new"
          className="px-4 py-2 bg-cyan-600 text-white font-medium rounded-lg hover:bg-cyan-700 transition-colors shadow-sm"
        >
          + Create New
        </Link>
      </header>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">คดีดำ</th>
                <th className="px-6 py-4">เนื้อหา</th>
                <th className="px-6 py-4">เจ้าของสำนวน</th>
                <th className="px-6 py-4">มาตรา</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {lists.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-cyan-600 font-medium">
                    {item.titleId}
                  </td>
                  <td className="px-6 py-4 text-gray-800 max-w-xs truncate" title={item.content || ''}>
                    {item.content || <span className="text-gray-400 italic">No content</span>}
                  </td>
                  <td className="px-6 py-4">
                    {item.author ? (
                      <div className="flex flex-col">
                        <span className="text-gray-900 font-medium">{item.author.fullname}</span>
                        <span className="text-xs text-gray-500 font-mono">@{item.author.authorId}</span>
                      </div>
                    ) : (
                      <span className="text-red-500 text-xs">Deleted</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {item.sections.map((rel) => (
                        <Badge key={rel.sectionId} variant="secondary" className="px-2 py-0.5 text-xs font-normal bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200">
                          ม.{rel.section.sectionId}
                        </Badge>
                      ))}
                      {item.sections.length === 0 && <span className="text-gray-400">-</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        title="Edit"
                      >
                        <Link
                          href={`/lists/${item.id}/edit`}
                          className="p-1 text-gray-400 hover:text-cyan-600 transition-colors"
                          title="Edit"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                        </Link>

                      </Button>

                      <form
                        action={async () => {
                          'use server'
                          await deleteList(item.id)
                        }}
                      >
                        <Button
                          type="submit"
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                        </Button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}

              {lists.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No lists found. Create one.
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
