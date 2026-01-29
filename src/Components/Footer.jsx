import { faFacebook, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faGlobe } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function Footer() {
    return <main className='text-white  text-center'>

        <footer className=' bg-[#2C3E50] py-4 px-4 sm:px-0 '>
            <div className="container">
                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 my-6 py-4">
                    <div className=" py-4">
                        <h2 className=' uppercase text-2xl font-semibold'>Location</h2>
                        <p className='py-3 px-5'>2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>
                    </div>
                    <div className=" py-4">
                        <h2 className=' uppercase text-2xl font-semibold'>AROUND THE WEB</h2>
                        <div className=' flex gap-3 justify-center mt-4'>
                          <div className="w-10 h-10 rounded-full border flex justify-center items-center">
                            <FontAwesomeIcon className=' cursor-pointer' icon={faFacebook} />
                          </div>
                          <div className="w-10 h-10 rounded-full border flex justify-center items-center">
                            <FontAwesomeIcon className=' cursor-pointer' icon={faTwitter} />
                          </div>
                          <div className="w-10 h-10 rounded-full border flex justify-center items-center">
                            <FontAwesomeIcon className=' cursor-pointer' icon={faLinkedin} />
                          </div>
                         <div className="w-10 h-10 rounded-full border flex justify-center items-center">
                             <FontAwesomeIcon className=' cursor-pointer' icon={faGlobe} />
                         </div>


                        </div>
                    </div>
                    <div className=" py-4">
                        <h2 className=' uppercase text-2xl font-semibold'>ABOUT FREELANCER</h2>
                        <p className='py-3 px-5'>Freelance is a free to use, licensed Bootstrap theme created by Route </p>
                    </div>
                </div>

            </div>

        </footer>
        <div className="bg-[#17212A] py-6">Copyright © Your Website 2021</div>

    </main>
}
