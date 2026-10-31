import React from 'react'
import { useNavigate } from 'react-router-dom'

function Hero() {
  const navigate = useNavigate()

  const navButtons = [
    { label: 'Start Focusing', path: '/focus', color: 'blue' },
    { label: 'Manage Tasks', path: '/todo', color: 'green' },
    { label: 'Settings', path: '/personalisation', color: 'purple' },
  ]

  return (
    <main className='theme-text flex flex-1 flex-col items-center justify-center gap-10 px-4 py-10 sm:gap-12 sm:px-6'>
        <div className='text-center'>
          <h1 className='text-5xl font-bold sm:text-7xl lg:text-[10rem]'>LONE STUDY</h1>
          <p className='theme-text-muted mt-3 text-lg sm:text-2xl lg:text-4xl'>A place for self learners</p>
        </div>

        <div className='flex flex-wrap justify-center gap-4 sm:gap-6'>
          {navButtons.map((btn) => (
            <button
              key={btn.path}
              onClick={() => navigate(btn.path)}
              className={`glass-button rounded-xl px-6 py-3 text-base font-bold sm:px-8 sm:py-4 sm:text-xl
              ${btn.color === 'blue' ? 'hover:bg-blue-500/25' : ''}
              ${btn.color === 'green' ? 'hover:bg-green-500/25' : ''}
              ${btn.color === 'purple' ? 'hover:bg-purple-500/25' : ''}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
    </main>
  )
}

export default Hero
