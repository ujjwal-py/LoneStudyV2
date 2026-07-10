import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Api from './services/Api'
import React from 'react'
import Navbar from './assets/components/Navbar'
import { useTheme } from './utils/Context'
import bg1 from './assets/images/bg_1.png'
import bg2 from './assets/images/bg_2.png'
import bg3 from './assets/images/bg_3.jpg'
import bg4 from './assets/images/bg_4.png'
import bg5 from './assets/images/bg_5.jpg'
import Focus from './assets/pages/Focus'
import Hero from './assets/pages/Hero'
import Todo from './assets/pages/Todo'
import Sign from './assets/pages/Sign'
import Profile from './assets/pages/Profile'
import NotFound from './assets/pages/NotFound'
import Settings from './assets/pages/Settings'
import Music from './assets/components/Music'

const backgrounds = [
  { id: 'bg_1', name: 'BG 1', src: bg1, theme: 'light' },
  { id: 'bg_2', name: 'BG 2', src: bg2, theme: 'dark' },
  { id: 'bg_3', name: 'BG 3', src: bg3, theme: 'dark' },
  { id: 'bg_4', name: 'BG 4', src: bg4, theme: 'light' },
  { id: 'bg_5', name: 'BG 5', src: bg5, theme: 'dark' },
]

function App() {
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)
  const location = useLocation()
  const showMusic = location.pathname !== '/auth'
  const [activeBackground, setActiveBackground] = useState(backgrounds[1].id)
  const { theme, setTheme } = useTheme()

  const currentBackground = backgrounds.find((item) => item.id === activeBackground) ?? backgrounds[1]
  const currentYear = new Date().getFullYear()

  const handleSelectBackground = (backgroundId) => {
    const selected = backgrounds.find((item) => item.id === backgroundId)

    if (!selected) return

    setActiveBackground(selected.id)
    setTheme(selected.theme)
  }

    useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await  Api.get('/auth/me')
        setUser((prev)=> response.data)
        
      } catch (err) {
        window.alert("Please sign in first");
        console.log("Please Sign in")
      } finally {
        setAuthChecked(true)
      }
    }
    checkAuth()
  }, [])
  return (
    
    <div className='relative min-h-screen bg-slate-950'>
      <div className='pointer-events-none fixed inset-0 z-0' style={{
        backgroundImage: `url(${currentBackground.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }} />
      
      <div
        className={`pointer-events-none fixed inset-0 z-0 ${
          theme === 'dark' ? 'bg-black/20' : 'bg-white/10'
        }`}
      />

      <div className='relative z-10 flex min-h-screen flex-col'>
        <Navbar/>
        <div className='relative flex flex-1 w-full'>
          <div className='flex-1 flex flex-col w-full'>
            <Routes>
              <Route path='/' element={<Hero/>} />
              <Route path='/focus' element={<Focus user={user} />} />
              <Route path='/todo' element={<Todo user={user} authChecked={authChecked} />} />
              <Route path='/auth' element={<Sign user={user} setUser={setUser} />} />
              <Route path='/profile' element={<Profile user={user} authChecked={authChecked} />} />
              <Route
                path='/settings'
                element={
                  <Settings
                    backgrounds={backgrounds}
                    activeBackground={activeBackground}
                    onSelectBackground={handleSelectBackground}
                  />
                }
              />
              <Route path='*' element={<NotFound/>} />
            </Routes>
          </div>
          {showMusic && (
            <div className='fixed top-27 right-6 z-50'>
              <Music />
            </div>
          )}
        </div>
        <footer className='relative z-10 border-t border-white/10 bg-slate-950/35 px-4 py-3 backdrop-blur-sm'>
          <div className='mx-auto flex w-full max-w-7xl flex-col gap-1 text-center text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:text-left'>
            <p>© {currentYear} LoneStudy. All rights reserved.</p>
            <a
              href='https://github.com/ujjwal-py'
              target='_blank'
              rel='noreferrer'
              className='font-semibold text-blue-200 transition hover:text-blue-100'
            >
              GitHub: ujjwal-py
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
