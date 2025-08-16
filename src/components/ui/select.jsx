import React from 'react'

export function Select({ className = '', children, ...props }){
  return (
    <select
      className={
        'h-10 w-full rounded-2xl border border-gray-300 bg-white px-3 py-2 text-sm '+
        'focus:outline-none focus:ring-2 focus:ring-black/50 '+className
      }
      {...props}
    >
      {children}
    </select>
  )
}