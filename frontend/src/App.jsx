import React from 'react'
import Navbar from './assets/components/Navbar'
import bg from './assets/images/bg_2.png'
import Focus from './assets/pages/Focus'
import Hero from './assets/pages/Hero'
import Todo from './assets/pages/Todo'
import { Routes, Route } from 'react-router-dom'
import Sign from './assets/pages/Sign'
import NotFound from './assets/pages/NotFound'
import Settings from './assets/pages/Settings'

function App() {
  return (
    <div className='relative min-h-screen bg-slate-950'>
      <div className='pointer-events-none fixed inset-0 z-0' style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }} />
      
      <div className="pointer-events-none fixed inset-0 z-0 bg-black/50"></div>

      <div className='relative z-10 flex min-h-screen flex-col'>
        <Navbar/>
        <Routes className='flex-1'>
          <Route path='/' element={<Hero/>} />
          <Route path='/focus' element={<Focus/>} />
          <Route path='/todo' element={<Todo/>} />
          <Route path='/profile' element={<Sign/>} />
          <Route path='/settings' element={<Settings/>} />
          <Route path='*' element={<NotFound/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
