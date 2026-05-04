import React from 'react'

const Topbar = () => {
  return (
    <div className='flex justify-between items-center bg-white shadow px-8 py-4'>
        <h1 className='text-xl font-semibold'>Dashboard</h1>

        <div className="flex items-center space-x-4">
            <input type="text" placeholder='Search...' className='border px-3 py-2 rounded-lg' />

            <div className="w-10 h-10 bg-gray-300 rounded-full"></div>

        </div>
      
    </div>
  )
}

export default Topbar
