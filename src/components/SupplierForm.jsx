import React, { useEffect, useState } from 'react'
import { Input } from './ui/input'
import { Select } from './ui/select'
import { Button } from './ui/button'

export default function SupplierForm({
  initial = { supplierCode:'', supplierName:'', address:'', province:'', city:'', pic:'' },
  provinces = [],
  cities = [],
  onProvinceChange,
  onSubmit,
  onCancel,
}){
  const [form, setForm] = useState(initial)

  useEffect(()=>{ setForm(initial) }, [initial])

  const change = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form className="space-y-3" onSubmit={submit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-600">SUPPLIER_CODE</label>
          <Input value={form.supplierCode} onChange={change('supplierCode')} placeholder="e.g. SUP001"/>
        </div>
        <div>
          <label className="text-xs text-gray-600">SUPPLIER_NAME</label>
          <Input value={form.supplierName} onChange={change('supplierName')} placeholder="e.g. PT Contoh"/>
        </div>
        <div className="md:col-span-2">
          <label className="text-xs text-gray-600">ADDRESS</label>
          <Input value={form.address} onChange={change('address')} placeholder="Alamat"/>
        </div>
        <div>
          <label className="text-xs text-gray-600">PROVINCE</label>
          <Select value={form.province || ''} onChange={(e)=>{ change('province')(e); onProvinceChange?.(e.target.value) }}>
            <option value="">-- Select --</option>
            {provinces.map(p => <option key={p} value={p}>{p}</option>)}
          </Select>
        </div>
        <div>
          <label className="text-xs text-gray-600">CITY</label>
          <Select value={form.city || ''} onChange={change('city')}>
            <option value="">-- Select --</option>
            {cities.map(c => <option key={c} value={c}>{c}</option>)}
          </Select>
        </div>
        <div>
          <label className="text-xs text-gray-600">PIC</label>
          <Input value={form.pic} onChange={change('pic')} placeholder="Nama PIC"/>
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" className="bg-gray-200 text-gray-900 hover:bg-gray-300" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}