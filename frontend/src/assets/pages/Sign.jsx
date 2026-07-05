import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import Api from '../../services/Api'

function Sign() {
  const [mode, setMode] = useState('signIn')
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      try {
        const res = await Api.get('/auth/me')
        if (res.data) {
          // User is authenticated, redirect to home
          navigate('/')
        }
      } catch (err) {
        // User is not authenticated, stay on sign page
        console.log('User not authenticated')
      }
    }

    checkAuth()
  }, [navigate])

  return (
    <main className='flex flex-1 flex-col gap-5 justify-center items-center p-4 text-white'>
      <div className='glass-soft flex gap-2 rounded-xl p-1.5'>
        <button
          onClick={() => setMode('signIn')}
          className={`rounded-lg px-7 py-2.5 text-base font-semibold transition ${
            mode === 'signIn'
              ? 'bg-blue-500/35 text-white shadow-sm'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => setMode('signUp')}
          className={`rounded-lg px-7 py-2.5 text-base font-semibold transition ${
            mode === 'signUp'
              ? 'bg-blue-500/35 text-white shadow-sm'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'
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
