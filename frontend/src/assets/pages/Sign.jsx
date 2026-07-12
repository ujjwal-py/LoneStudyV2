import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { useUser } from '../../utils/UserContext'

function Sign() {
  const [mode, setMode] = useState('signIn')
  const navigate = useNavigate()
  const { user, authChecked } = useUser()

  useEffect(() => {
    if (!authChecked) return

    if (user) {
      navigate('/profile', { replace: true })
    }
  }, [authChecked, navigate, user])

  return (
    <main className='theme-text flex flex-1 flex-col items-center justify-center gap-5 px-4 py-8 sm:px-6'>
      <div className='glass-soft flex gap-2 rounded-xl p-1.5'>
        <button
          onClick={() => setMode('signIn')}
          className={`rounded-lg px-7 py-2.5 text-base font-semibold transition ${
            mode === 'signIn'
              ? 'bg-blue-500/35 theme-text shadow-sm'
              : 'theme-text-muted hover:bg-white/10 hover:text-blue-400'
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => setMode('signUp')}
          className={`rounded-lg px-7 py-2.5 text-base font-semibold transition ${
            mode === 'signUp'
              ? 'bg-blue-500/35 theme-text shadow-sm'
              : 'theme-text-muted hover:bg-white/10 hover:text-blue-400'
          }`}
        >
          Sign Up
        </button>
      </div>

      <AuthForm mode={mode} />
    </main>
  )
}

export default Sign
