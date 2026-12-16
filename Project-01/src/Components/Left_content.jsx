import React from 'react'
import shoes from '../assets/shoe_image.png'
const Left_content = () => {
  return (
    <div className='w-full h-full flex overflow-hidden'>
        <div className=' h-full w-full'>
            <h1 className=' flex justify-content-center ml-5 font-bold text-8xl mb-10 '>YOUR FEET <br /> DESERVE <br />   THE BEST</h1>
            <p className='flex justify-content-center ml-10 mb-5'>
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO <br />
             HELP YOU WITH OUR SHOES.YOUR FEET DESERVE <br /> 
             THE BEST AND WE’RE HERE TO HELP YOU WITH OUR <br /> 
             SHOES.
            </p>
            <div className=' flex justify-content-center w-full  ml-10 gap-9   '>
            <button className='bg-red-500 text-white w-[150px] p-1 rounded text-2xl active:scale-90 '>Shop Now</button>
            <button className=' bg-transparent text-gray-600 p-1 w-[150px] font-medium  text-2xl  active:scale-90 border-1'>Category</button>

            </div>
        </div>  
            <div className='w-full h-full mt-5'>
              <img className='w-[530px]' src={shoes} alt="" />
            </div>
    </div>
  )}
export default Left_content