import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-6 px-16'>
        <h3 className='uppercase bg-black text-white rounded-full px-6 py-2'>Target Audience</h3>
        <button className='uppercase bg-gray-200 py-2 px-6 rounded-full tracking-widest'>Digital banking platform</button>
    </div>
  )
}

export default Navbar