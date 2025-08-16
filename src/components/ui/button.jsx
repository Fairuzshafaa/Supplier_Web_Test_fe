import React from 'react'

export function Button({ className = '', ...props }) {
  return (
    <button
      className={
        'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium ' +
        '!bg-[#7A1C1C] !text-white hover:!bg-[#6b1717] transition-colors ' +
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1C1C]/40 ' +
        'disabled:opacity-50 disabled:pointer-events-none ' +
        className
      }
      {...props}
    />
  )
}
