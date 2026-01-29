import React, { useState } from 'react'
import port1 from "../assets/poert1.png"
import port2 from "../assets/port2.png"
import port3 from "../assets/port3.png"
import Content from './Content'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'

export default function Portfolio() {
  const arr = [port1, port2, port3, port1, port2, port3]
  const [selectedImg, setSelectedImg] = useState(false)



  return <>

    <div className="py-10 mt-28">
      <Content content={"portfolio component"} color={"[#2C3E50]"} />
      <div className=" py-5 custome-padding grid md:grid-cols-2 lg:grid-cols-3 gap-10 rounded-xl">
        {arr.map((img, index) => <div className=' relative cursor-pointer group' onClick={() => setSelectedImg(img)}>
          <img src={img} alt="photo" className='w-full rounded-xl ' key={index} />
          <div className="absolute top-0 right-0 left-0 bottom-0 group-hover:flex justify-center items-center
            bg-teal-500/85 rounded-xl hidden group-hover:duration-1000">
            <FontAwesomeIcon icon={faPlus} className='text-white text-[110px]' />
          </div>
        </div>)}
      </div>
      {
        selectedImg && <div className=' fixed top-0 right-0 left-0 bottom-0 flex justify-center items-center bg-teal-500/40' onClick={() =>setSelectedImg(false)}>
          <img src={selectedImg} alt="selectedImg" className=' w-[500px] rounded-xl' />
        </div>
      }
    </div>


  </>
}
