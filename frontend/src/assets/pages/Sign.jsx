import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Api from '../../services/Api'

function Sign({ user, setUser }) {
  const [mode, setMode] = useState('signIn')
  const navigate = useNavigate()

  // If already logged in, go straight to profile
  useEffect(() => {
    const checkAuth = async () => {
      try {
        await Api.get('/auth/me')
        navigate('/profile', { replace: true })
      } catch {
        // Not signed in — stay here
      }
    }
    checkAuth()
  }, [navigate])

  return (
    <main className='theme-text flex flex-1 flex-col gap-5 justify-center items-center p-4'>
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

      <AuthForm mode={mode} user={user} setUser={setUser} />
    </main>
  )
}

export default Sign
