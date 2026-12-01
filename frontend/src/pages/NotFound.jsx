import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <main className='theme-text flex flex-1 flex-col justify-center items-center gap-8 p-6'>
      <div className='text-center'>
        <h1 className='text-9xl font-bold text-red-500 mb-4'>404</h1>
        <h2 className='text-5xl font-bold mb-2'>Page Not Found</h2>
        <p className='theme-text-muted text-2xl mb-8'>Sorry, the page you're looking for doesn't exist on the web.</p>
      </div>

      <div className='flex gap-6'>
        <button
          onClick={() => navigate('/')}
          className='glass-button rounded-xl border-blue-300/40 bg-blue-500/25 px-10 py-4 text-xl font-bold hover:bg-blue-500/40'
        >
          Go to Home
        </button>
        <button
          onClick={() => navigate(-1)}
          className='glass-button rounded-xl px-10 py-4 text-xl font-bold'
        >
          Go Back
        </button>
      </div>
    </main>
  )
}

export default NotFound
