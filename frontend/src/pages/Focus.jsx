import React from 'react'
import Pomodoro from '../components/Pomodoro'



function Focus({ focusTask, setFocusTask }) {
  return (
    <main className='relative flex flex-1 w-full justify-center px-4 py-6 pb-24 sm:px-6 sm:pb-28'>
  
    <Pomodoro focusTask={focusTask} setFocusTask={setFocusTask}/>

    </main>
  )
}

export default Focus
