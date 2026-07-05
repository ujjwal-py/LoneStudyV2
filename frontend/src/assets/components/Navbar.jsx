import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Api from '../../services/Api'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await Api.post('/auth/logout')
      navigate('/profile')
    } catch (err) {
      console.log('Logout error:', err)
      navigate('/')
    }
  }

  return (
    <nav className='shrink-0 p-4'>
      <div className='glass-panel flex justify-between items-center rounded-2xl px-6 py-4'>
        <div className='flex gap-8'>
          <Link to='/' className='text-2xl font-bold text-white hover:text-blue-300 transition'>
            LoneStudy
          </Link>
          <div className='flex gap-6'>
            <Link to='/focus' className='text-lg text-white hover:text-blue-300 transition font-semibold'>
              Focus
            </Link>
            <Link to='/todo' className='text-lg text-white hover:text-blue-300 transition font-semibold'>
              To-do
            </Link>
            <Link to='/settings' className='text-lg text-white hover:text-blue-300 transition font-semibold'>
              Settings
            </Link>
          </div>
        </div>
        <div className='flex gap-4'>
          <button
            onClick={handleLogout}
            className='glass-button rounded-lg px-6 py-2 text-lg font-semibold hover:border-red-300/60 hover:bg-red-500/25'
          >
            Logout
          </button>
          <Link to='/profile' className='glass-button rounded-lg px-6 py-2 text-lg font-semibold hover:border-blue-300/60 hover:bg-blue-500/25'>
            Profile
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
