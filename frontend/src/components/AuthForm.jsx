import React, { useState, useReducer, useEffect } from 'react'
import Api from '../services/Api'
import { useNavigate } from 'react-router-dom'
import { userAtom } from '../store/atoms/atoms'
import { useRecoilState, useSetRecoilState } from 'recoil'

function AuthForm({ mode = 'signIn' }) {
  const [userRecoil,setUserRecoil] = useRecoilState(userAtom);
  const navigate = useNavigate()

  useEffect(() => {
    const checkUser = async() => {
      if (userRecoil) {
        navigate('/profile')
      }
    }
    checkUser()
  },[])

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword:""
  })
  const initialState = {
    loading: false,
    message: "",
    error: false,
    success: false,
    userId: ""
  }
  function reducer(state, action) {
    switch(action.type) {
      case "FETCH" : 
        return {
          ...state, 
          loading: true,
          message: "hold tight, we are fetching your data"
        };
      case "SUCCESS" : 
        return {
          ...state,
          loading: false,
          success: true,
          error: false,
          message: action.payload.message,
          userId: action.payload.user
        };
      case "FAIL" : 
        return {
          ...state,
          loading: false,
          error: true,
          success: false,
          message: action.payload.message || action.payload
        };
      case "PASSWORD" : 
        return {
          ...state,
          loading: false,
          error: true,
          success: false,
          message: "Passwords doesn't match"
        }
      };
      
  }

  const [state, dispatch] = useReducer(reducer, initialState);
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch({
      type:"FETCH"
    })

    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
      if (mode === 'signIn') {
        const res = await Api.post('/auth/signin', {
          email: formData.email,
          password: formData.password,
          timezone,
        })
        // await refreshUser()
        dispatch({
          type: "SUCCESS",
          payload: res.data
        })
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          userId: ""
        })
        setTimeout(() => {
          navigate('/profile')
        }, 1000)
      }
      else if (mode === 'signUp') {
        if (formData.password !== formData.confirmPassword) {
          dispatch({type: "PASSWORD"});
          return;
        }
        
        const res = await Api.post('/auth/signup', {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          timezone,
        })
        // await refreshUser()

        dispatch({type: "SUCCESS", payload: res.data})
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          userId: ""
        })
        setTimeout(() => {
          navigate('/profile')
        }, 1000)
        
      }
    }
    catch (err) {
      dispatch({
        type: "FAIL", 
        payload: err.response?.data?.message || "Something went wrong"
      });
      console.log(err.response?.data?.message || "something went wrong");
    }
    finally {
      try {
        const response = await Api.get('/auth/me');
        setUserRecoil(response.data);
      } catch {
        setUserRecoil(null);
      }
    }
  }

  return (
    <div className='glass-panel w-full max-w-md rounded-2xl p-7 sm:p-8'>
      <h2 className='theme-text mb-7 text-center text-3xl font-semibold'>
        {mode === 'signIn' ? 'Sign In' : 'Sign Up'}
      </h2>

      {state.error && (
        <div className='bg-red-500/30 border-2 border-red-500 rounded-lg p-3 mb-4 text-red-200 text-sm'>
          {state.message}
        </div>
      )}

      {state.success && (
        <div className='bg-green-500/30 border-2 border-green-500 rounded-lg p-3 mb-4 text-green-200'>
          {state.message}
        </div>
      )}

      <form className='flex flex-col gap-5' onSubmit={handleSubmit}>
        
        {mode === 'signUp' && (
          <div className='flex flex-col gap-2'>
            <div className='flex flex-col gap-2'>
              <label className='theme-text-muted text-sm font-medium'>Name</label>
              <input
                placeholder='Enter name'
                className='glass-input w-full rounded-xl px-4 py-3'
                type='text'
                name='name'
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            {/* {fieldErrors.name && (
              <p className='text-sm text-red-300'>{fieldErrors.name}</p>
            )} */}
          </div>
        )}

        <div className='flex flex-col gap-2'>
          <div className='flex flex-col gap-2'>
            <label className='theme-text-muted text-sm font-medium'>Email</label>
            <input
              placeholder='Enter email'
              className='glass-input w-full rounded-xl px-4 py-3'
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          {/* {fieldErrors.email && (
            <p className='text-sm text-red-300'>{fieldErrors.email}</p>
          )} */}
        </div>

        <div className='flex flex-col gap-2'>
          <div className='flex flex-col gap-2'>
            <label className='theme-text-muted text-sm font-medium'>Password</label>
            <input
              placeholder='Enter password'
              className='glass-input w-full rounded-xl px-4 py-3'
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          {/* {fieldErrors.password && (
            <p className='text-sm text-red-300'>{fieldErrors.password}</p>
          )} */}
        </div>

        {mode === 'signUp' && (
          <div className='flex flex-col gap-2'>
            <div className='flex flex-col gap-2'>
              <label className='theme-text-muted text-sm font-medium'>Confirm password</label>
              <input
                placeholder='Confirm password'
                className='glass-input w-full rounded-xl px-4 py-3'
                type='password'
                name='confirmPassword'
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            {/* {fieldErrors.confirmPassword && (
              <p className='text-sm text-red-300'>{fieldErrors.confirmPassword}</p>
            )} */}
          </div>
        )}

        <button
          type='submit'
          disabled={state.loading}
          className='glass-button mt-1 cursor-pointer rounded-xl border-blue-300/40 bg-blue-500/30 p-3 font-semibold hover:bg-blue-500/45 disabled:cursor-not-allowed disabled:opacity-50'
        >
          {state.loading ? 'Loading...' : (mode === 'signIn' ? 'Sign In' : 'Sign Up')}
        </button>
      </form>
    </div>
  )
}

export default AuthForm
