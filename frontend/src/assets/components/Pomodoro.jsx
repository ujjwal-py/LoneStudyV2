import React, { useEffect, useRef, useState } from 'react'
import play from '../images/play-svgrepo-com.svg'
import pause from '../images/pause-svgrepo-com-blue.svg'
import restart from '../images/restart-circle-svgrepo-com.svg'
import Api from '../../services/Api'
import { timerAtom } from '../store/atoms/atoms'
import { useRecoilValue, useSetRecoilState } from 'recoil'

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function Pomodoro({ focusTask, setFocusTask }) {
  const [session, setSession] = useState('WORK')
  // const [timer, setTimer] = useState(formatTime(WORK_TIME))
  const setTimer = useSetRecoilState(timerAtom);
  const timer = useRecoilValue(timerAtom);

  const intervalRef = useRef(null)
  const endTimeRef = useRef(Date.now() + WORK_TIME * 1000)
  const remainingSecondsRef = useRef(WORK_TIME)
  const sessionRef = useRef('WORK')

  const syncRemainingTime = () => {
    const remainingMs = endTimeRef.current - Date.now()
    const remainingSeconds = Math.max(0, Math.round(remainingMs / 1000))
    remainingSecondsRef.current = remainingSeconds
    setTimer(formatTime(remainingSeconds))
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

  const changeSession = (nextSession) => {
    sessionRef.current = nextSession
    setSession(nextSession)
  }

  const beginSession = (durationSeconds) => {
    remainingSecondsRef.current = durationSeconds
    endTimeRef.current = Date.now() + durationSeconds * 1000
    setTimer(formatTime(durationSeconds))

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    intervalRef.current = setInterval(tick, 1000)
  }

  const pauseTimer = () => {
    if (intervalRef.current === null) return

    syncRemainingTime()
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  const tick = () => {
    const remainingSeconds = syncRemainingTime()

    if (remainingSeconds > 0) {
      return
    }

    pauseTimer()

    if (sessionRef.current === 'WORK') {
      window.alert('Work session completed!')
      updateTaskMinutes()
      changeSession('BREAK')
      beginSession(BREAK_TIME)
    } else {
      window.alert('Break session completed!')
      changeSession('WORK')
      beginSession(WORK_TIME)
    }
  }

  const startTimer = () => {
    if (intervalRef.current !== null) return

    endTimeRef.current = Date.now() + remainingSecondsRef.current * 1000
    intervalRef.current = setInterval(tick, 1000)
  }

  const restartTimer = () => {
    pauseTimer()
    changeSession('WORK')
    remainingSecondsRef.current = WORK_TIME
    endTimeRef.current = Date.now() + WORK_TIME * 1000
    setTimer(formatTime(WORK_TIME))
  }

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && intervalRef.current !== null) {
        tick()
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)

      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [session])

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
