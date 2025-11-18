import React from 'react'
import Header from '../Others/Header'
import CreateTask from '../Others/CreateTask'
import AllTask from '../Others/AllTask'

const AdminDashboard = () => {
  return (
    <div className="min-h-screen w-full bg-gray-50 p-10">
      <Header />
      <CreateTask />
      <AllTask />
      
    </div>
  )
}

export default AdminDashboard