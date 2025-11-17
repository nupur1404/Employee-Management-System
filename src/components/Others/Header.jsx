import React from 'react'

const Header = () => {
  return (
    <div className='flex items-center justify-between p-5 border-b-2 border-gray-300'>
      <h1 className='text-2xl font-medium text-white'>Hello <br /> <span className='text-3xl font-semibold'>Nupur 👋 </span></h1>
      <button className='bg-red-600 text-lg font-medium text-white px-5 py-2 rounded-sm'>Logout</button>
    </div>
  )
}

export default Header
