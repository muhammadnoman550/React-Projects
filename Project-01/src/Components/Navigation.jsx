import React from 'react'
import logo from '../assets/brand_logo.png'
const Navigation = () => {
  return (
    <div>
        <nav className='w-full h-full flex justify-content-between  mt-4 mb-15 '>
            <div className='flex w-[76px] justify-content-center  ' >
                <img className='ml-10' src={logo} alt="logo" />
            </div>
                <ul className='flex justify-center w-full h-full gap-5 uppercase font-bold ' > 
                    <li><a href="/">Menu</a></li>
                    <li><a href="/">Location</a></li> 
                    <li><a href="/">About</a></li>
                    <li><a href="/">Contact</a></li>

                </ul>
                <button className='w-[75px]  text-white bg-red-500 rounded mr-10 pr-8 pl-4  active:scale-90 '>Login</button>

        </nav>
    </div>
  )
}

export default Navigation