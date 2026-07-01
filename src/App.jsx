import React from 'react'
import Navbar from './assets/components/Navbar'
import bg from './assets/images/bg_2.png'
import Focus from './assets/pages/Focus'
import Hero from './assets/pages/Hero'
import Todo from './assets/pages/Todo'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className='relative min-h-screen' style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}>
      
      <div className="pointer-events-none absolute inset-0 z-0 bg-black/50"></div>

      <div className='relative z-10'>
        <Navbar/>
        <Routes>
          <Route path='/focus' element={<Focus/>} />
          <Route path='/' element={<Hero/>} />
          <Route path='/todo' element={<Todo/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
