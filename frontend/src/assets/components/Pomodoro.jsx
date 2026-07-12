import React, { useState, useEffect, useRef } from 'react'
import play from '../images/play-svgrepo-com.svg'
import pause from '../images/pause-svgrepo-com-blue.svg'
import restart from '../images/restart-circle-svgrepo-com.svg'
import Api from '../../services/Api'

function Pomodoro({ focusTask, setFocusTask }) {
    const WORK_TIME = 1500;
    const BREAK_TIME = 300; 
    
    const [timer, setTimer] = useState(`${WORK_TIME / 60}:00`)
    const intervalRef = useRef(null)
    const [session, setSession] = useState('WORK')

    const updateTaskMinutes = async() => {
        if (!focusTask) return
        
        try {
            const newMinutes = (focusTask.minutes || 0) + Math.floor(WORK_TIME/60);
            const newCyclesDone = focusTask.cycles_done + 1
            
            await Api.put(`/task/update/${focusTask._id}`, {
                minutes: newMinutes,
                cycles_done: newCyclesDone
            })
            
            // Update local state
            setFocusTask(prev => ({
                ...prev,
                minutes: newMinutes,
                cycles_done: newCyclesDone
            }))
        }
        catch (err) {
            console.log('Error updating task:', err)
        }
    }

    const startTimer = () => {
        if (intervalRef.current !== null) return;
        
        intervalRef.current =  setInterval(() => {
            setTimer(previousTimer => {
                const [minutes, seconds] = previousTimer.split(':').map(Number)
                const totalSeconds = minutes * 60 + seconds - 1;
                
                if (totalSeconds <= 0) {
                    pauseTimer();
                    
                    if (session === 'WORK') {
                        window.alert(`Work Session completed!`)
                        // Update task minutes
                        updateTaskMinutes()
                        setSession('BREAK');
                        return `${BREAK_TIME / 60}:00`;
                    }
                    else {
                        window.alert(`Break Session completed`)
                        setSession('WORK');
                        return `${WORK_TIME/ 60}:00`;
                    }
                }
                
                
                const newMinutes = Math.floor(totalSeconds / 60)
                const newSeconds = totalSeconds % 60

                return `${String(newMinutes).padStart(2, '0')}:${String(newSeconds).padStart(2, '0')}`
            })
        }, 1000)
    }

    const pauseTimer = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null
    }

    const restartTimer = () => {
        pauseTimer()
        setTimer('25:00')
        setSession(`WORK`)
    }
    
  return (
    <div className='flex flex-1 flex-col items-center gap-8 px-4 py-6 pb-28 sm:px-6 sm:pb-32'>
        {/* Timer Display */}
        <div className='glass-soft flex w-full max-w-4xl flex-col items-center gap-5 rounded-[2rem] px-4 py-6 sm:gap-6 sm:px-8 sm:py-8 lg:px-12'>
            <h1 className='theme-text text-6xl font-bold text-center sm:text-7xl lg:text-[10rem]'>{timer}</h1>
            <h1 className={`text-2xl font-bold sm:text-4xl lg:text-5xl ${session === 'WORK' ? 'text-yellow-500' : 'text-green-400'}`}>
                {session} SESSION
            </h1>

            {/* Control Buttons */}
            <div className='theme-text flex gap-4 text-4xl sm:gap-6 lg:gap-10'>
                <button 
                    className='glass-button h-12 w-12 cursor-pointer rounded-full p-2 sm:h-14 sm:w-14' 
                    onClick={startTimer}
                    title='Start'
                >
                    <img src={play} alt='play'/>
                </button>
                <button 
                    className='glass-button h-12 w-12 rounded-full p-2 sm:h-14 sm:w-14'
                    onClick={pauseTimer}
                    title='Pause'
                >
                    <img src={pause} alt='pause'/>
                </button>
                <button 
                    className='glass-button h-12 w-12 rounded-full p-2 sm:h-14 sm:w-14'
                    onClick={restartTimer}
                    title='Restart'
                >
                    <img src={restart} alt='restart'/>
                </button>
            </div>
        </div>

        {/* Task Selection and Display */}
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
                            <p className='text-2xl font-bold text-yellow-300'>{focusTask.cycles_done}/{focusTask.cycles}</p>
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
