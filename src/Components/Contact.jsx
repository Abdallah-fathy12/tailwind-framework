import React from 'react'
import Content from './Content'

export default function Contact() {
  return (
    <div className='py-10 mt-28'>
      <Content content={"contact component"} color={"[#2C3E50]"} />
      <div className=" flex flex-col justify-center items-center gap-5 py-10">
        <div className='w-[500px]'>
          <label for="name"></label>
          <input type='text' name='name' id='name' className='w-full py-3 px-2 form-control border
           border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400' placeholder='userName' />
        </div>
         <div className='w-[500px]'>
          <label for="email"></label>
          <input type='email' name='email' id='email' className='w-full py-3 px-2 form-control border
           border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400' placeholder='userEmail' />
        </div>
         <div className='w-[500px]'>
          <label for="age"></label>
          <input type='number' name='age' id='age' className='w-full py-3 px-2 form-control border
           border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400' placeholder='userAge' />
        </div>
         <div className='w-[500px]'>
          <label for="password"></label>
          <input type='password' name='password' id='password' className='w-full py-3 px-2 form-control border
           border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400' placeholder='userPassword' />
        </div>
        <button className=' border py-2 px-5 hover:px-55 duration-1000 cursor-pointer rounded-xl bg-[#1D293D] text-white text-1xl'>Register</button>
      </div>
    </div>
  )
}
