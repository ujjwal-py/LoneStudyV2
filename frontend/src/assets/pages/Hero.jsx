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
    <main className='theme-text flex flex-1 flex-col justify-center items-center gap-12 px-6 py-10'>
        <div className='text-center'>
          <h1 className='text-[10rem] font-bold'>LONE STUDY</h1>
          <p className='theme-text-muted text-4xl'>A place for self learners</p>
        </div>

        <div className='flex gap-6 flex-wrap justify-center'>
          {navButtons.map((btn) => (
            <button
              key={btn.path}
              onClick={() => navigate(btn.path)}
              className={`glass-button rounded-xl px-10 py-4 text-xl font-bold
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
