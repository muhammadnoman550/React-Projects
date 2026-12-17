import React from 'react'
import logo from '../assets/Frame 2 1.png'

const Navigation = () => {
  return (
    <div  >
      <nav className='w-full h-full flex mb-10 justify-between justify-items-center '>
        <div className=' w-[72px] '>
            <img src={logo} alt="" />
        </div>
        <div className='w-full h-full'>
            <ul className='flex gap-5 justify-end pr-8  mt-4 uppercase font-medium'>
                <li><a href="/">Home</a></li>
                <li><a href="/">About</a></li>
                <li><a href="/">Contact</a></li>

            </ul>
        </div>
      </nav>
    </div>
  )
}

export default Navigation
