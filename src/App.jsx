import React from 'react'
import Navbar from './components/Navbar'
import SuppliersPage from './pages/SuppliersPage'

export default function App() {
  return (
    <div className="bg-white text-gray-900 min-w-screen flex flex-col">
      <Navbar />
      <div className="flex-1 w-full p-4 md:p-6">
        <SuppliersPage />
      </div>
    </div>
  )
}