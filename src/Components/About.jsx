import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import Content from './Content'



export default function About() {
  return <>

    


    <div className="py-40 px-10 bg-[#1ABC9C] custome-padding mt-28">
      
      <Content content={"about component"} color={"[#2C3E50]"} />
      <div className="text-white grid md:grid-cols-2 gap-8 md:px-8 lg:px-16 py-6">
        <p>Freelancer is a free bootstrap theme created by Route. The download includes
          the complete source files including HTML, CSS, and JavaScript as well as
          optional SASS stylesheets for easy customization.</p>
        <p>Freelancer is a free bootstrap theme created by Route. The download includes
          the complete source files including HTML, CSS, and JavaScript as well as
          optional SASS stylesheets for easy customization.</p>
      </div>
    </div>

  </>
}
