import React from 'react'

import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
    return <>

        <nav className='fixed left-0 top-0 right-0  custome-padding py-10 px-10 md-16 lg-24 flex justify-between items-center bg-slate-800 text-white uppercase '>
            <h2 className=' text-3xl font-bold '>
                <Link to={"/"}>start Framework</Link>
            </h2>
             
            <ul className=' flex gap-10 text-sm font-bold'>
                <li className=' '>
                    <NavLink to={"/about"}> About</NavLink>
                </li >
                <li>
                    <NavLink to={"/portfolio"}> Portfolio</NavLink>
                </li>
                <li>
                    <NavLink to={"/contact"}> Contact</NavLink>
                </li>
            </ul>
        </nav>

    </>
}
