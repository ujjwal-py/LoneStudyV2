import React from 'react'
import Pomodoro from '../components/Pomodoro'
import Music from '../components/Music'


function Focus() {
  return (
    <main className='relative flex flex-1 justify-center w-full'>
        <Pomodoro/>
        <div className='absolute top-0 right-0 p-6 z-10'>
          <Music/>
        </div>
    </main>
  )
}

export default Focus
