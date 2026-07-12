import React from 'react'
import { Link } from 'react-router-dom'
import Api from '../../services/Api'
import { useTheme } from '../../utils/Context'
import { useUser } from '../../utils/UserContext'

function Navbar({ onClearFocusTask }) {
  const { theme, toggleTheme } = useTheme()
  const { clearUser } = useUser()

  const handleLogout = async () => {
    try {
      await Api.post('/auth/logout')
      clearUser()
      onClearFocusTask?.()
      window.location.href = '/auth'
    } catch (err) {
      console.log('Logout error:', err)
      clearUser()
      onClearFocusTask?.()
      window.location.href = '/auth'
    }
  }


  return (
    <nav className='shrink-0 p-4'>
      <div className='glass-panel flex flex-col gap-4 rounded-2xl px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6'>
        <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8'>
          <Link to='/' className='theme-nav-link text-xl font-bold sm:text-2xl'>
            LoneStudy
          </Link>
          <div className='flex flex-wrap gap-x-5 gap-y-2 sm:gap-6'>
            <Link to='/focus' className='theme-nav-link text-sm font-semibold sm:text-lg'>
              Focus
            </Link>
            <Link to='/todo' className='theme-nav-link text-sm font-semibold sm:text-lg'>
              To-do
            </Link>
            <Link to='/settings' className='theme-nav-link text-sm font-semibold sm:text-lg'>
              Settings
            </Link>
          </div>
        </div>
        <div className='flex flex-wrap gap-3 sm:gap-4'>
          <button
            type='button'
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-pressed={theme === 'dark'}
            className='glass-button rounded-lg px-3 py-2 text-sm font-semibold sm:px-4'
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>

          <Link to='/profile' className='glass-button rounded-lg px-4 py-2 text-sm font-semibold hover:border-blue-300/60 hover:bg-blue-500/25 sm:px-6 sm:text-lg'>
            Profile
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
