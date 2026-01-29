import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

export default function Content({content , color}) {
    return <>

        <div className="flex flex-col items-center gap-3">
            <h2 className={`text-3xl font-bold uppercase text-${color}`}> {content} </h2>
            <div className='flex items-center gap-3'>
                <div className={`w-15 h-1 bg-${color}`}></div>
                <FontAwesomeIcon icon={faStar} className={`text-${color}`} />
                <div className={`w-15 h-1 bg-${color}`}></div>
            </div>
        </div>

    </>
}
