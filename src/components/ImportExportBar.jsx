import React, { useRef } from 'react'
import { Button } from './ui/button'
import { Upload, Download } from 'lucide-react'

export default function ImportExportBar({ onImport, onExport }){
  const fileRef = useRef(null)

  const handleFile = (e) => {
    const f = e.target.files?.[0]
    if (f) onImport(f)
    e.target.value = ''
  }

  return (
    <div className="flex items-center gap-2">
      <input type="file" accept=".xlsx,.xls" className="hidden" ref={fileRef} onChange={handleFile} />
      <Button type="button" onClick={()=>fileRef.current?.click()} title="Import Excel">
        <Upload size={16} className="mr-2"/> Import
      </Button>
      <Button type="button" onClick={onExport} title="Export Excel" className="bg-white text-gray-900 border border-gray-300 hover:bg-gray-50">
        <Download size={16} className="mr-2"/> Export
      </Button>
    </div>
  )
}