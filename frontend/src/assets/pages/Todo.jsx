import React, { useEffect, useState } from 'react'
import Api from '../../services/Api'
import ErrorHandler from '../../utils/ErrorHandler'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../utils/UserContext'

function Todo({ focusTask, setFocusTask }) {
  const navigate = useNavigate()
  const { user, authChecked } = useUser()
  
  const [taskData, setTaskData] = useState({
    title: "",
    cycles: 1,
    cycles_done: 0,
    minutes: 0,
    completed: false
  })

  const [taskList, setTaskList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!authChecked) return

    if (!user) {
      window.alert("You need to login to use this feature")
      navigate('/auth', { replace: true })
      return
    }

    fetchTasks()
  }, [authChecked, navigate, user])



  const fetchTasks = async() => {
    setLoading(true)
    try {
      const res = await Api.get('/task/tasks', {params: {status: "pending"}});
      // Ensure we always set an array
      setTaskList(Array.isArray(res.data) ? res.data : []);
    }
    catch (err) {
      console.log(err);
      setError(ErrorHandler.formatError(err))
      setTaskList([]) // Set empty array on error
    }
    finally {
      setLoading(false)
    }
  }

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
      fetchTasks()
    }
    catch (err) {
      setError(ErrorHandler.formatError(err))
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({
        ...prev,
        [name]: name === 'cycles' ? parseInt(value) : value
    }));
  };

  const handleCompleteTask = async(taskId) => {
    try {
      await Api.put(`/task/update/${taskId}`, {
        completed: true
      })
      if (focusTask?._id === taskId) {
        setFocusTask(null)
      }
      fetchTasks()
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
        
        {error && (
          <div className='bg-red-500/30 border-2 border-red-500 rounded-lg p-4 mb-4 text-red-200 text-center'>
            {error}
          </div>
        )}

        {success && (
          <div className='bg-green-500/30 border-2 border-green-500 rounded-lg p-4 mb-4 text-green-200 text-center'>
            {success}
          </div>
        )}

        <div className='flex min-h-[70vh] flex-col gap-6 lg:flex-row'>
          {/* New Task Form */}
          <div className='glass-panel h-fit w-full rounded-2xl p-5 sm:p-6 lg:w-[38%] lg:p-8'>
            <h2 className='mb-6 text-center text-2xl font-semibold sm:text-3xl lg:text-4xl'>New Task</h2>
            <form className='flex flex-col gap-6' onSubmit={handleSubmit}>
              <div className='flex flex-col gap-2'>
                <label className='text-sm font-semibold sm:text-lg'>Title</label>
                <input 
                  placeholder='Enter task title'
                  className='glass-input rounded-xl p-3 text-base sm:text-lg'
                  type='text' 
                  name='title'
                  value={taskData.title}
                  onChange={handleChange}
                  required
                /> 
              </div>

              <div className='flex flex-col gap-2'>
                <label className='text-sm font-semibold sm:text-lg'>Number of Cycles</label>
                <input 
                  type='number' 
                  min={1} 
                  max={100} 
                  step={1}
                  className='glass-input rounded-xl p-3 text-base sm:text-lg'
                  name='cycles'
                  value={taskData.cycles}
                  onChange={handleChange}
                  required
                /> 
              </div>

              <button 
                type='submit'
                disabled={loading}
                className='glass-button cursor-pointer rounded-xl border-blue-300/40 bg-blue-500/30 p-3 text-base font-bold hover:bg-blue-500/45 disabled:cursor-not-allowed disabled:opacity-50 sm:text-xl'
              >
                {loading ? 'Adding...' : 'Add Task'}
              </button>
            </form>
          </div>

          {/* Active Tasks */}
          <div className='glass-panel w-full rounded-2xl p-5 sm:p-6 lg:w-[60%] lg:p-8'>
            <h2 className='mb-6 text-center text-2xl font-semibold sm:text-3xl lg:text-4xl'>
              Active Tasks {taskList.length > 0 && `(${taskList.filter(t => !t.completed).length})`}
            </h2>
            
            {loading ? (
              <div className='theme-text-muted text-center text-lg sm:text-2xl'>Loading tasks...</div>
            ) : taskList.filter(t => !t.completed).length === 0 ? (
              <div className='theme-text-muted text-center text-lg sm:text-2xl'>No active tasks yet. Create one to get started!</div>
            ) : (
              <div className='space-y-3 max-h-[60vh] overflow-y-auto'>
                {taskList.filter(t => !t.completed).map((task) => (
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
