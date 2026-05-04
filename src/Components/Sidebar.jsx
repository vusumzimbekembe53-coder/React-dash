import { ListCollapse } from 'lucide-react'
import React from 'react'

const Sidebar = () => {
  return (
    <div className='bg-gray-900 text-white w-64 min-h-screen p-6'>
      <h2 className='text-2xl font-bold mb-8'>MySaaS</h2>

      <ul className='space-y-6'>

        <li className='hover:text-blue-400 cursor-pointer'>Dashboard</li>
        <li className='hover:text-blue-400 cursor-pointer'>Users</li>
        <li className='hover:text-blue-400 cursor-pointer'>Analytics</li>
        <li className='hover:text-blue-400 cursor-pointer'>Settings</li>
        

      </ul>
    </div>
  )
}

export default Sidebar
