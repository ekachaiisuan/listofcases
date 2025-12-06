import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center justify-center gap-16">
      <main className="flex flex-col gap-8 items-center sm:items-start text-gray-900">
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2">
            <a
               href="/authors"
               className="inline-block px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              Manage Authors CRUD
            </a>
          </li>
          <li className="mb-2">
            <a
               href="/sections"
               className="inline-block px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              Manage Sections CRUD
            </a>
          </li>
          <li className="mb-2">
            <a
               href="/dashboard"
               className="inline-block px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              Search Dashboard
            </a>
          </li>
          <li className="mb-2">
            <a
               href="/lists"
               className="inline-block px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              Manage Lists CRUD
            </a>
          </li>
        </ol>
      </main>
    </div>
  );
}
