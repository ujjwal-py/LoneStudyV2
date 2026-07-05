import React, { useState } from 'react'
import Api from '../../services/Api'
import { useNavigate } from 'react-router-dom'
import ErrorHandler from '../../utils/ErrorHandler'

function AuthForm({ mode = 'signIn' }) {
  const navigate = useNavigate()
  
  const [authData, setAuthData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState({})
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAuthData((prev) => ({
      ...prev,
      [name]: value
    }));
    setError("")
    setFieldErrors(prev => ({
      ...prev,
      [name]: ""
    }))
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    setError("")
    setFieldErrors({})
    setSuccess("")

    try {
      if (mode === 'signIn') {
        const res = await Api.post('/auth/signin', {
          email: authData.email,
          password: authData.password
        })
        setSuccess('Signed in successfully!')
        setAuthData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        })
        setTimeout(() => {
          navigate('/')
        }, 1000)
      }
      else if (mode === 'signUp') {
        if (authData.password !== authData.confirmPassword) {
          setFieldErrors(prev => ({
            ...prev,
            confirmPassword: 'Passwords do not match'
          }))
          setLoading(false)
          return
        }
        
        if (authData.password.length < 8) {
          setFieldErrors(prev => ({
            ...prev,
            password: 'Password must be at least 6 characters'
          }))
          setLoading(false)
          return
        }

        const res = await Api.post('/auth/signup', {
          name: authData.name,
          email: authData.email,
          password: authData.password
        })
        setSuccess('Account created successfully! Redirecting to sign in...')
        setAuthData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        })
        setTimeout(() => {
          window.location.reload()
        }, 2000)
      }
    }
    catch (err) {
      const formattedError = ErrorHandler.formatError(err)
      const errors = ErrorHandler.getFieldErrors(err)
      
      setError(formattedError)
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors)
      }
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <div className='glass-panel w-full max-w-md rounded-2xl p-7 sm:p-8'>
      <h2 className='mb-7 text-center text-3xl font-semibold text-white'>
        {mode === 'signIn' ? 'Sign In' : 'Sign Up'}
      </h2>

      {error && (
        <div className='bg-red-500/30 border-2 border-red-500 rounded-lg p-3 mb-4 text-red-200 text-sm'>
          {error}
        </div>
      )}

      {success && (
        <div className='bg-green-500/30 border-2 border-green-500 rounded-lg p-3 mb-4 text-green-200'>
          {success}
        </div>
      )}

      <form className='flex flex-col gap-5' onSubmit={handleSubmit}>
        
        {mode === 'signUp' && (
          <div className='flex flex-col gap-2'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-medium text-slate-200'>Name</label>
              <input
                placeholder='Enter name'
                className={`glass-input w-full rounded-xl px-4 py-3 ${
                  fieldErrors.name ? 'border-red-400/70 text-red-100' : ''
                }`}
                type='text'
                name='name'
                value={authData.name}
                onChange={handleChange}
                required
              />
            </div>
            {fieldErrors.name && (
              <p className='text-sm text-red-300'>{fieldErrors.name}</p>
            )}
          </div>
        )}

        <div className='flex flex-col gap-2'>
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-slate-200'>Email</label>
            <input
              placeholder='Enter email'
              className={`glass-input w-full rounded-xl px-4 py-3 ${
                fieldErrors.email ? 'border-red-400/70 text-red-100' : ''
              }`}
              type='email'
              name='email'
              value={authData.email}
              onChange={handleChange}
              required
            />
          </div>
          {fieldErrors.email && (
            <p className='text-sm text-red-300'>{fieldErrors.email}</p>
          )}
        </div>

        <div className='flex flex-col gap-2'>
          <div className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-slate-200'>Password</label>
            <input
              placeholder='Enter password'
              className={`glass-input w-full rounded-xl px-4 py-3 ${
                fieldErrors.password ? 'border-red-400/70 text-red-100' : ''
              }`}
              type='password'
              name='password'
              value={authData.password}
              onChange={handleChange}
              required
            />
          </div>
          {fieldErrors.password && (
            <p className='text-sm text-red-300'>{fieldErrors.password}</p>
          )}
        </div>

        {mode === 'signUp' && (
          <div className='flex flex-col gap-2'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-medium text-slate-200'>Confirm password</label>
              <input
                placeholder='Confirm password'
                className={`glass-input w-full rounded-xl px-4 py-3 ${
                  fieldErrors.confirmPassword ? 'border-red-400/70 text-red-100' : ''
                }`}
                type='password'
                name='confirmPassword'
                value={authData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            {fieldErrors.confirmPassword && (
              <p className='text-sm text-red-300'>{fieldErrors.confirmPassword}</p>
            )}
          </div>
        )}

        <button
          type='submit'
          disabled={loading}
          className='glass-button mt-1 cursor-pointer rounded-xl border-blue-300/40 bg-blue-500/30 p-3 font-semibold text-white hover:bg-blue-500/45 disabled:cursor-not-allowed disabled:opacity-50'
        >
          {loading ? 'Loading...' : (mode === 'signIn' ? 'Sign In' : 'Sign Up')}
        </button>
      </form>
    </div>
  )
}

export default AuthForm
