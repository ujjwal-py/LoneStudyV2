import React from 'react'
import Pomodoro from '../components/Pomodoro'
import { RecoilRoot } from 'recoil'


function Focus({ focusTask, setFocusTask }) {
  return (
    <main className='relative flex flex-1 w-full justify-center px-4 py-6 pb-24 sm:px-6 sm:pb-28'>
      <RecoilRoot>
          <Pomodoro focusTask={focusTask} setFocusTask={setFocusTask}/>
      </RecoilRoot>
    </main>
  )
}

export default Focus
