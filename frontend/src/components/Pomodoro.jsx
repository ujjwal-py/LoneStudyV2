import React, { useEffect } from 'react'
import play from '../assets/images/play-svgrepo-com.svg'
import pause from '../assets/images/pause-svgrepo-com-blue.svg'
import restart from '../assets/images/restart-circle-svgrepo-com.svg'
import Api from '../services/Api'
import { timerAtom, timerSessionAtom } from '../store/atoms/atoms'
import { useRecoilState } from 'recoil'

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

const timerRuntime = {
  intervalId: null,
  endTime: null,
  remainingSeconds: WORK_TIME,
  session: 'WORK',
  setTimer: null,
  setSession: null,
  onWorkComplete: null,
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function Pomodoro({ focusTask, setFocusTask }) {
  const [timer, setTimer] = useRecoilState(timerAtom)
  const [session, setSession] = useRecoilState(timerSessionAtom)

  const publishTimer = () => {
    const remainingMs = timerRuntime.endTime
      ? timerRuntime.endTime - Date.now()
      : timerRuntime.remainingSeconds * 1000
    const remainingSeconds = Math.max(0, Math.round(remainingMs / 1000))
    timerRuntime.remainingSeconds = remainingSeconds
    timerRuntime.setTimer?.(formatTime(remainingSeconds))
    timerRuntime.setSession?.(timerRuntime.session)
    return remainingSeconds
  }

  const updateTaskMinutes = async () => {
    if (!focusTask) return

    try {
      const newMinutes = (focusTask.minutes || 0) + Math.floor(WORK_TIME / 60)
      const newCyclesDone = (focusTask.cycles_done || 0) + 1

      await Api.put(`/task/update/${focusTask._id}`, {
        minutes: newMinutes,
        cycles_done: newCyclesDone,
      })

      setFocusTask((prev) => {
        if (!prev) return prev
        return {
          ...prev,
          minutes: newMinutes,
          cycles_done: newCyclesDone,
        }
      })
    } catch (err) {
      console.log('Error updating task:', err)
    }
  }

  useEffect(() => {
    timerRuntime.setTimer = setTimer
    timerRuntime.setSession = setSession
    publishTimer()

    return () => {
      timerRuntime.setTimer = null
      timerRuntime.setSession = null
    }
  }, [setTimer, setSession])

  useEffect(() => {
    timerRuntime.onWorkComplete = updateTaskMinutes

    return () => {
      timerRuntime.onWorkComplete = null
    }
  }, [focusTask, setFocusTask])

  const beginSession = (durationSeconds) => {
    timerRuntime.remainingSeconds = durationSeconds
    timerRuntime.endTime = Date.now() + durationSeconds * 1000
    publishTimer()
  }

  const pauseTimer = () => {
    if (timerRuntime.intervalId === null) return

    publishTimer()
    clearInterval(timerRuntime.intervalId)
    timerRuntime.intervalId = null
    timerRuntime.endTime = null
  }

  const tick = () => {
    const remainingSeconds = publishTimer()

    if (remainingSeconds > 0) {
      return
    }

    pauseTimer()

    if (timerRuntime.session === 'WORK') {
      window.alert('Work session completed!')
      timerRuntime.onWorkComplete?.()
      timerRuntime.session = 'BREAK'
      beginSession(BREAK_TIME)
      startTimer()
    } else {
      window.alert('Break session completed!')
      timerRuntime.session = 'WORK'
      beginSession(WORK_TIME)
      startTimer()
    }
  }

  const startTimer = () => {
    if (timerRuntime.intervalId !== null) return

    timerRuntime.endTime = Date.now() + timerRuntime.remainingSeconds * 1000
    timerRuntime.intervalId = setInterval(tick, 1000)
  }

  const restartTimer = () => {
    pauseTimer()
    timerRuntime.session = 'WORK'
    beginSession(WORK_TIME)
  }



  return (
    <div className='flex flex-1 flex-col items-center gap-8 px-4 py-6 pb-28 sm:px-6 sm:pb-32'>
      <div className='glass-soft flex w-full max-w-4xl flex-col items-center gap-5 rounded-[2rem] px-4 py-6 sm:gap-6 sm:px-8 sm:py-8 lg:px-12'>
        <h1 className='theme-text text-center text-6xl font-bold sm:text-7xl lg:text-[10rem]'>
          {timer}
        </h1>
        <h1
          className={`text-2xl font-bold sm:text-4xl lg:text-5xl ${
            session === 'WORK' ? 'text-yellow-500' : 'text-green-400'
          }`}
        >
          {session} SESSION
        </h1>

        <div className='theme-text flex gap-4 text-4xl sm:gap-6 lg:gap-10'>
          <button
            className='glass-button h-12 w-12 cursor-pointer rounded-full p-2 sm:h-14 sm:w-14'
            onClick={startTimer}
            title='Start'
            type='button'
          >
            <img src={play} alt='play' />
          </button>
          <button
            className='glass-button h-12 w-12 rounded-full p-2 sm:h-14 sm:w-14'
            onClick={pauseTimer}
            title='Pause'
            type='button'
          >
            <img src={pause} alt='pause' />
          </button>
          <button
            className='glass-button h-12 w-12 rounded-full p-2 sm:h-14 sm:w-14'
            onClick={restartTimer}
            title='Restart'
            type='button'
          >
            <img src={restart} alt='restart' />
          </button>
        </div>
      </div>

      <div className='w-full max-w-4xl pb-10 sm:pb-12'>
        {!focusTask ? (
          <div className='glass-panel rounded-2xl px-6 py-5 text-center sm:px-8 sm:py-6'>
            <p className='theme-text text-lg font-semibold sm:text-2xl'>No task for focus</p>
            <p className='theme-text-muted mt-2 text-sm sm:text-base'>
              Pick one from the todo page to start a focus session.
            </p>
          </div>
        ) : (
          <div className='glass-panel flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6'>
            <div className='text-center sm:text-left'>
              <p className='theme-text-muted text-lg'>Task</p>
              <p className='theme-text text-2xl font-bold'>{focusTask.title}</p>
            </div>
            <div className='flex flex-wrap justify-center gap-6 sm:justify-end'>
              <div className='text-center'>
                <p className='theme-text-muted text-sm sm:text-lg'>Cycles</p>
                <p className='text-2xl font-bold text-yellow-300'>
                  {focusTask.cycles_done}/{focusTask.cycles}
                </p>
              </div>
              <div className='text-center'>
                <p className='theme-text-muted text-sm sm:text-lg'>Total Minutes</p>
                <p className='text-2xl font-bold text-red-300'>{focusTask.minutes}min</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Pomodoro
