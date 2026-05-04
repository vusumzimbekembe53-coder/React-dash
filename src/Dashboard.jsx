import React from 'react'
import StatCard from './Components/StatCard'
import DataTable from './Components/DataTable'
import Topbar from './Components/Topbar'
import Sidebar from './Components/Sidebar'

const Dashboard = () => {
  return (
    <div className='flex'>
      <Sidebar/>


      <div className="flex-1 bg-gray-100 min-h-screen">
        <Topbar/>

        <div className="p-8">

        <div className="grid md:grid-cols-3 gap-6">
          <StatCard title="Total Users" value="1,245"/>
          <StatCard title="Revenue" value="$4,320"/>
          <StatCard title="Active Sessions" value="312"/>


        </div>

          <DataTable/>



        </div>

      </div>
      
    </div>
  )
}

export default Dashboard
