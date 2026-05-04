import React from 'react'

const DataTable = () => {
    const users = [
        {id:1, name: "John Doe" , email: "john@example"},
        {id:2, name: "Jane Smith" , email: "jane@example"},
        {id:3, name: "Michael Lee" , email: "mich@example"},
    ]
  return (
    <div className='bg-white rounded-2xl shadow p-6 mt-6'>
        <h2 className="text-xl font-bold mb-4"> Recent Users</h2>
      
    <table className='w-full text-left'>
        <thead>
            <tr className="border-b">
                <th className="pb-2">Name</th>
                <th className="pb-2">Email</th>
            </tr>
        </thead>

    <tbody>
        {users.map(user =>(
            <tr key={user.id} className='border-b hover:bg-gray-50'>
                <td className="py-2">{user.name}</td>
                <td className="py-2">{user.email}</td>


            </tr>
        ))}
    </tbody>


    </table>

    </div>
  )
}

export default DataTable
