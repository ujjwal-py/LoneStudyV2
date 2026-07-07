import React, { useState, useEffect, useRef } from 'react'
import play from '../images/play-svgrepo-com.svg'
import pause from '../images/pause-svgrepo-com.svg'
import restart from '../images/restart-circle-svgrepo-com.svg'
import Api from '../../services/Api'
import { useNavigate } from 'react-router-dom'

function Pomodoro() {
    const WORK_TIME = 1500;
    const BREAK_TIME = 300; 
    const navigate = useNavigate()
    
    const [timer, setTimer] = useState(`${WORK_TIME / 60}:00`)
    const intervalRef = useRef(null)
    const [session, setSession] = useState('WORK')
    const [focusTask, setFocusTask] = useState(null)
    const [taskList, setTaskList] = useState([])
    const [showTaskList, setShowTaskList] = useState(false)
    


    useEffect(() => {
        fetchTasks()
    }, [])

    const fetchTasks = async() => {
        try {
            const res = await Api.get('/stats/tasks')
            const incompleteTasks = res.data.filter(task => !task.completed)
            setTaskList(Array.isArray(incompleteTasks) ? incompleteTasks : [])
        }
        catch (err) {
            console.log('Error fetching tasks:', err)
            setTaskList([])
        }
    }

    const checkAuthAndShowTasks = async () => {
        try {
            await Api.get('/auth/me')
            // User is authenticated, show task list
            setShowTaskList(true)
        } catch (err) {
            // User is not authenticated, redirect to sign page
            window.alert("You need to login first")
            navigate('/profile')
        }
    }

    const selectTask = (task) => {
        setFocusTask(task)
        setShowTaskList(false)
    }

    const updateTaskMinutes = async(totalSeconds) => {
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
            
            setWorkMinutesCompleted(0)
            fetchTasks()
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
        setSession(`${WORK_TIME/ 60}:00`)
    }
    
  return (
    <div className='flex flex-1 flex-col gap-8 justify-center items-center p-6'>
        {/* Timer Display */}
        <div className='glass-soft flex flex-col gap-6 justify-center items-center rounded-[2rem] px-12 py-8'>
            <h1 className='theme-text text-[10rem] font-bold text-center'>{timer}</h1>
            <h1 className={`text-5xl font-bold ${session === 'WORK' ? 'text-yellow-500' : 'text-green-400'}`}>
                {session} SESSION
            </h1>

            {/* Control Buttons */}
            <div className='theme-text text-4xl flex gap-10'>
                <button 
                    className='glass-button h-14 w-14 cursor-pointer rounded-full p-2' 
                    onClick={startTimer}
                    title='Start'
                >
                    <img src={play} alt='play'/>
                </button>
                <button 
                    className='glass-button h-14 w-14 rounded-full p-2'
                    onClick={pauseTimer}
                    title='Pause'
                >
                    <img src={pause} alt='pause'/>
                </button>
                <button 
                    className='glass-button h-14 w-14 rounded-full p-2'
                    onClick={restartTimer}
                    title='Restart'
                >
                    <img src={restart} alt='restart'/>
                </button>
            </div>
        </div>

        {/* Task Selection and Display */}
        <div className='relative'>
            {!focusTask ? (
                <button
                    onClick={checkAuthAndShowTasks}
                    className='glass-button rounded-2xl border-blue-300/40 bg-blue-500/25 px-8 py-4 text-2xl font-bold hover:bg-blue-500/40'
                >
                    Select a Task to Focus
                </button>
            ) : (
                <div className='glass-panel flex justify-center gap-4 rounded-2xl p-6'>
                    <div className='text-center'>
                        <p className='theme-text-muted text-lg'>Task</p>
                        <p className='theme-text text-2xl font-bold'>{focusTask.title}</p>
                    </div>
                    <div className='text-center'>
                        <p className='theme-text-muted text-lg'>Cycles</p>
                        <p className='text-2xl font-bold text-yellow-300'>{focusTask.cycles_done}/{focusTask.cycles}</p>
                    </div>
                    <div className='text-center'>
                        <p className='theme-text-muted text-lg'>Total Minutes</p>
                        <p className='text-2xl font-bold text-red-300'>{focusTask.minutes}min</p>
                    </div>
                    <button
                        onClick={() => setShowTaskList(!showTaskList)}
                        className='glass-button rounded-lg px-4 py-2 font-semibold'
                    >
                        Change Task
                    </button>
                </div>
            )}

            {/* Task List Dropdown */}
            {showTaskList && (
                <div className='glass-panel absolute top-full mt-4 left-1/2 z-50 max-h-96 w-96 -translate-x-1/2 overflow-y-auto rounded-2xl p-4'>
                    {taskList.length === 0 ? (
                        <div className='theme-text text-center py-4'>
                            No tasks available. Create a task first!
                        </div>
                    ) : (
                        <div className='space-y-2'>
                            {taskList.map((task) => (
                                <button
                                    key={task._id}
                                    onClick={() => selectTask(task)}
                                    className={`w-full text-left p-4 rounded-lg border-2 transition ${
                                        focusTask?._id === task._id
                                            ? 'bg-blue-500/50 border-blue-400 theme-text'
                                            : 'bg-white/10 border-white/15 hover:bg-white/20 theme-text backdrop-blur-sm'
                                    }`}
                                >
                                    <div className='flex justify-between items-center'>
                                        <span className='font-semibold'>{task.title}</span>
                                        <span className='theme-text-muted text-sm'>{task.cycles_done}/{task.cycles}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    </div>
  )
}

export default Pomodoro
