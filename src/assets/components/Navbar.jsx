import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
        <div className='flex justify-between  p-3  bg-gray-600/30 rounded-2xl text-xl text-white font-bold border-2 border-gray-500 h-[5%]'>
            <div className='flex gap-44 '>
                <Link to='/'>LoneStudy</Link>
                <Link to='/focus'>Focus</Link>
                <Link to='/todo'>To-do list</Link>
                <Link to='/personalisation'>Personalisation</Link>
            </div>
            <div>
                <Link to='/profile'>Profile</Link>
            </div>
        </div>
        
    </nav>
  )
}

export default Navbar