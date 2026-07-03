import React, { useState } from 'react'

function Todo() {
  const [taskData, setTaskData] = useState({
    title: "",
    cycles: 1,
    inFocus: false,
    completed: false
  })
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(taskData);
    setTaskData({
      title: "",
      cycles: 1,
      inFocus: false,
      completed: false
    })
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({
        ...prev,
        [name]: value
    }));
  };
  return (
    <div className='text-white'>
        <h1 className='text-[6rem] text-white text-center font-bold'>Todo List</h1>
        <div className='flex justify-between m-2 min-h-2/3'>
          <div className='bg-gray-600/60 p-4 w-[40%] rounded-2xl border-4 border-gray-500'>
            <h2 className='text-4xl font-semibold text-center'>New Task</h2>
            <form className='flex flex-col gap-6 mt-4' onSubmit={handleSubmit}>
              <div className='flex gap-4'>
                <label className='w-32 text-lg'>Title</label>
                <input placeholder='Enter the title for task'
                className='border-2 border-gray-300 rounded-2xl text-lg p-1 w-2/3'
                type='text' 
                name='title'
                value={taskData.title}
                onChange={handleChange}
                required/> 
              </div>
              <div className='flex gap-4'>
                 <label className='w-32 text-lg'>Number of Cycles</label>
                <input type='number' min={1} max={100} step={1}
                className='border-2 border-gray-300 rounded-2xl text-lg p-1'
                name='cycles'
                value={taskData.cycles}
                onChange={handleChange}
                required/> 
              </div>
              <button type='submit'
              className='font-bold text-xl bg-blue-500/50 rounded-lg p-2 cursor-pointer 
              hover:border-2 border-blue-300'
              >Add</button>
            
            </form>
          </div>
          <div className='bg-gray-600/60 rounded-2xl p-2 w-[50%] border-4 border-gray-500'>
            <h2 className='text-4xl font-semibold text-center mb-4 '>Active Tasks</h2>
            <ul className='text-lg  '>
              <div className='flex justify-between bg-blue-700/30 rounded-2xl p-2 '>
                <div className='text-lg '>Hello this is a task</div>
                <p>2/4</p>
                <p>Focus</p>
                <p>Done</p>

              </div>
            </ul>
          </div>
        </div>
    </div>
  )
}

export default Todo