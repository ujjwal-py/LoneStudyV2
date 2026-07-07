import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Api from '../../services/Api'
import { useTheme } from '../../utils/Context'

function Navbar() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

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
          <Link to='/' className='theme-nav-link text-2xl font-bold'>
            LoneStudy
          </Link>
          <div className='flex gap-6'>
            <Link to='/focus' className='theme-nav-link text-lg font-semibold'>
              Focus
            </Link>
            <Link to='/todo' className='theme-nav-link text-lg font-semibold'>
              To-do
            </Link>
            <Link to='/settings' className='theme-nav-link text-lg font-semibold'>
              Settings
            </Link>
          </div>
        </div>
        <div className='flex gap-4'>
          <button
            type='button'
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'dark'}
            className='glass-button rounded-lg px-4 py-2 font-semibold'
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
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
