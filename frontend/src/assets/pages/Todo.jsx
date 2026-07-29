import React, { useEffect, useState } from 'react'
import Api from '../../services/Api'
import ErrorHandler from '../../utils/ErrorHandler'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../utils/UserContext'
import useFetch from '../hooks/useFetch'


function NewTask({refresh, setRefresh}) {
  const [taskData, setTaskData] = useState({
    title: "",
    cycles: 1,
    cycles_done: 0,
    minutes: 0,
    completed: false
  })

  const [data, setdata] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({
        ...prev,
        [name]: name === 'cycles' ? parseInt(value) : value
    }));
  };


  const handleSubmit = async(e) => {
    e.preventDefault();
    setError("")
    setSuccess("")
    
    try {
      const res = await Api.post('/task/newtask', {
        title: taskData.title,
        cycles: taskData.cycles,
        cycles_done: 0,
        minutes: 0,
        completed: false
      })
      setSuccess('Task added successfully!')
      setTaskData({
        title: "",
        cycles: 1,
        cycles_done: 0,
        minutes: 0,
        completed: false
      })
      setRefresh((prev)=> !prev)
    }
    catch (err) {
      setError(ErrorHandler.formatError(err))
    }
  }

  return (
    <aside className='glass-panel h-fit w-full rounded-3xl p-5 sm:p-6 lg:w-[38%] lg:p-8'>
      <div className='mb-6 space-y-2'>

        <h2 className='text-2xl font-semibold sm:text-3xl lg:text-4xl'>
          New Task
        </h2>
        <p className='max-w-md text-sm text-slate-300 sm:text-base'>
          Add a focused task and set how many cycles you want to complete.
        </p>
      </div>

      {error && (
        <div className='mb-4 rounded-2xl border border-red-400/50 bg-red-500/20 px-4 py-3 text-center text-sm font-medium text-red-100 shadow-lg shadow-red-950/10'>
          {error}
        </div>
      )}

      {success && (
        <div className='mb-4 rounded-2xl border border-emerald-400/50 bg-emerald-500/20 px-4 py-3 text-center text-sm font-medium text-emerald-100 shadow-lg shadow-emerald-950/10'>
          {success}
        </div>
      )}

      <form className='space-y-5' onSubmit={handleSubmit}>
        <div className='space-y-2'>
          <label className='text-sm font-semibold tracking-wide text-slate-100 sm:text-base'>
            Title
          </label>
          <input
            placeholder='Enter task title'
            className='glass-input w-full rounded-2xl px-4 py-3 text-base placeholder:italic sm:text-lg'
            type='text'
            name='title'
            value={taskData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className='space-y-2'>
          <label className='text-sm font-semibold tracking-wide text-slate-100 sm:text-base'>
            Number of Cycles
          </label>
          <input
            type='number'
            min={1}
            max={100}
            step={1}
            className='glass-input w-full rounded-2xl px-4 py-3 text-base sm:text-lg'
            name='cycles'
            value={taskData.cycles}
            onChange={handleChange}
            required
          />
        </div>



        <button
          type='submit'
          disabled={loading}
          className='glass-button flex w-full items-center justify-center gap-2 rounded-2xl border-blue-300/40 bg-gradient-to-r from-blue-500/30 to-cyan-500/25 px-4 py-3 text-base font-semibold tracking-wide hover:from-blue-500/40 hover:to-cyan-500/35 disabled:cursor-not-allowed disabled:opacity-50 sm:text-lg'
        >
          <span className='text-lg leading-none'>{loading ? 'Adding...' : '+'}</span>
          <span>{loading ? 'Adding Task' : 'Add Task'}</span>
        </button>
      </form>
    </aside>
  )
}

function Todo({ focusTask, setFocusTask }) {
  const navigate = useNavigate()
  const { user, authChecked } = useUser()
  const [refresh, setRefresh] = useState(false)
  const {data, error, loading} = useFetch('/task/tasks', {status: "pending"}, refresh);

  useEffect(() => {
    if (!authChecked) return

    if (!user) {
      window.alert("You need to login to use this feature")
      navigate('/auth', { replace: true })
      return
    }

  }, [authChecked, navigate, user])



  // const fetchTasks = async() => {
  //   setLoading(true)
  //   try {
  //     const res = await Api.get('/task/tasks', {params: {status: "pending"}});
  //     // Ensure we always set an array
  //     setdata(Array.isArray(res.data) ? res.data : []);
  //   }
  //   catch (err) {
  //     console.log(err);
  //     setError(ErrorHandler.formatError(err))
  //     setdata([]) // Set empty array on error
  //   }
  //   finally {
  //     setLoading(false)
  //   }
  // }

  

  const handleCompleteTask = async(taskId) => {
    try {
      await Api.put(`/task/update/${taskId}`, {
        completed: true
      })
      if (focusTask?._id === taskId) {
        setFocusTask(null)
      }
      setRefresh((prev)=> !prev)
    }
    catch (err) {
      console.log(err)
    }
  }

  const handleFocusTask = (task) => {
    setFocusTask(task)
    window.alert(`Focused task set to "${task.title}"`)
  }
  
  return (
    <main className='theme-text flex-1 px-4 py-6 sm:px-6'>
        <h1 className='mb-8 text-center text-4xl font-bold sm:text-5xl lg:text-6xl'>Todo List</h1>
        <div className='flex min-h-[70vh] flex-col gap-6 lg:flex-row'>
        <NewTask refresh={refresh} setRefresh={setRefresh} />
        

          {/* Active Tasks */}
          <div className='glass-panel w-full rounded-2xl p-5 sm:p-6 lg:w-[60%] lg:p-8'>
            <h2 className='mb-6 text-center text-2xl font-semibold sm:text-3xl lg:text-4xl'>
              Active Tasks {data?.length > 0 && `(${data.filter(t => !t.completed).length})`}
            </h2>
            
            {loading ? (
              <div className='theme-text-muted text-center text-lg sm:text-2xl'>Loading tasks...</div>
            ) : data?.filter(t => !t.completed).length === 0 ? (
              <div className='theme-text-muted text-center text-lg sm:text-2xl'>No active tasks yet. Create one to get started!</div>
            ) : (
              <div className='space-y-3 max-h-[60vh] overflow-y-auto'>
                {data?.filter(t => !t.completed).map((task) => (
                  <div 
                    key={task._id} 
                  className={`flex flex-col gap-4 rounded-2xl border-2 p-4 transition sm:flex-row sm:items-center sm:justify-between ${
                      task.completed 
                        ? 'bg-white/5 border-white/10 opacity-60' 
                        : 'bg-white/10 border-white/20 hover:bg-white/15 backdrop-blur-sm'
                    }`}
                  >
                    <div className='flex-1'>
                      <h3 className={`text-base font-semibold sm:text-lg ${task.completed ? 'theme-text-subtle line-through' : 'theme-text'}`}>
                        {task.title}
                      </h3>
                    </div>

                    <div className='theme-text flex items-center justify-between gap-4 sm:gap-6'>
                      <div className='text-center'>
                        <p className='theme-text-muted text-sm'>Cycles</p>
                        <p className='text-lg font-bold'>{task.cycles_done}/{task.cycles}</p>
                      </div>

                      <div className='text-center'>
                        <p className='theme-text-muted text-sm'>Minutes</p>
                        <p className='text-lg font-bold text-yellow-300'>{task.minutes}min</p>
                      </div>

                      <button
                        type='button'
                        onClick={() => handleFocusTask(task)}
                        className={`glass-button rounded-full px-4 py-2 text-sm font-semibold ${
                          focusTask?._id === task._id
                            ? 'border-blue-300/70 bg-blue-500/35 text-blue-50'
                            : 'border-blue-300/40 bg-blue-500/25 hover:bg-blue-500/40'
                        }`}
                        title='Set as focus task'
                      >
                        Focus
                      </button>
                      {!task.completed && (
                        <button
                          onClick={() => handleCompleteTask(task._id)}
                          className='glass-button flex h-10 w-10 items-center justify-center rounded-full border-green-300/40 bg-green-500/25 text-xl font-bold hover:bg-green-500/40'
                          title='Mark as completed'
                        >
                          ✓
                        </button>
                      )}

                      {task.completed && (
                        <div className='text-green-400 text-2xl'>✓</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
    </main>
  )
}

export default Todo
