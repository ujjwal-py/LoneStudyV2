import React, { useState, useEffect, useRef } from 'react'
import play from '../images/play-svgrepo-com.svg'
import pause from '../images/pause-svgrepo-com.svg'
import restart from '../images/restart-circle-svgrepo-com.svg'

function Pomodoro() {
    const [timer, setTimer] = useState('25:00')
    const intervalRef = useRef(null)
    const [session, setSession] = useState('WORK')
    const WORK_TIME = 120;
    const BREAK_TIME = 60;
    const startTimer = () => {
        if (intervalRef.current !== null) return;
        const min = timer.slice(0,2);
        
        intervalRef.current =  setInterval(() => {
            setTimer(previousTimer => {

                const [minutes, seconds] = previousTimer.split(':').map(Number)
                const totalSeconds = minutes * 60 + seconds - 1;
                if (totalSeconds <= 0) {
                    pauseTimer();
                    window.alert(`${session} Session completed`)
                    if (session === 'WORK') {
                        setSession('BREAK');
                        return '05:00'
                    }
                    else {
                        setSession('WORK');
                        return '25:00';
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
    }
    
  return (
    <div>
        <div className='flex flex-col gap-4 justify-center items-center'>
            <h1 className='text-[10rem] font-bold text-white  text-center'>{timer}</h1>
            <h1 className='text-4xl text-white  font-bold'>{session}</h1>
            <div className='text-4xl flex gap-10 text-white'>
                <button className='w-10 p-1 bg-gray-200/50 rounded-full border-2 border-gray-300  cursor-pointer' 
                onClick={startTimer}
                ><img src={play}/></button>
                <button className='w-10 p-1 bg-gray-200/50 rounded-full border-2 border-gray-300 cursor-pointer'
                onClick={pauseTimer}
                ><img src={pause}/></button>
                <button className='w-10 p-1 bg-gray-200/50 rounded-full border-2 border-gray-300 cursor-pointer'
                onClick={restartTimer}
                ><img src={restart}/></button>
            </div>
            <div className='flex justify-center gap-4 bg-gray-900/50 p-2 rounded-2xl border-2 border-gray-300 mt-4'>
                <p className='text-2xl text-white'>leetcode revision and web dev</p>
                <p className='text-2xl text-red-300'>30min</p>
                <p className='text-2xl text-yellow-300'>1/4</p>
            </div>
        </div>
        
    </div>
  )
}

export default Pomodoro
