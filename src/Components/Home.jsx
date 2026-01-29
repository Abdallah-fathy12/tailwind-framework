import React from 'react'
import avataar from "../assets/avataaars.svg"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import Content from './Content'


export default function Home() {
  return <>


    <div className=' mt-28 flex flex-col items-center justify-center py-10 gap-6 bg-[#1ABC9C] '>
      <div className='w-1/6'>
        <img className=' w-full' src={avataar} alt="homePhoto" />
      </div>
      
      <Content content={"start framework"} color={"[#2C3E50]"} />
      <p className='text-white'>Graphic Artist - Web Designer - Illustrator</p>
    </div>


  </>
}
