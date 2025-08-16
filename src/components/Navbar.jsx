import React from 'react'
import { Factory } from 'lucide-react'

export default function Navbar({ title = 'Supplier Maintenance Screen' }) {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur border-b shadow-sm">
      <div className="w-full px-4 sm:px-6 py-3 flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white shadow">
          <Factory size={20} />
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          {title}
        </h1>
      </div>
    </header>
  )
}
