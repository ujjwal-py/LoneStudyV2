import React from 'react'

function Todo() {
  return (
    <div className='text-white'>
        <h1 className='text-[6rem] text-white text-center font-bold'>Todo List</h1>
        <div className='flex justify-between m-2 min-h-2/3'>
          <div className='bg-gray-600/60 p-4 w-[40%] rounded-2xl border-4 border-gray-500'>
            <h2 className='text-4xl font-semibold text-center'>Create new Task</h2>
            <form className='flex flex-col gap-6 mt-4 '>
              <div className='flex gap-4'>
                <label className='w-32 text-lg'>Title</label>
                <input placeholder='Enter the title for task'
                className='border-2 border-blue-300 text-lg p-1 w-[80%]'
                type='text' 
                required/> 
              </div>
              <div className='flex gap-4'>
                 <label className='w-32 text-lg'>Number of Cycles</label>
                <input type='number' min={1} max={100} step={1}
                className='border-2 border-blue-300 text-lg p-1'
                required/> 
              </div>
              <button type='submit'
              className='font-bold text-xl bg-blue-500/50 rounded-lg p-2 cursor-pointer 
              hover:border-2 border-blue-300'
              >Add</button>
            
            </form>
          </div>
          <div className='bg-gray-600/60 rounded-2xl p-2 w-[50%]'>
            <h2 className='text-4xl font-semibold text-center '>Active Tasks</h2>
            <ul className='text-lg  '>
              <div className='flex justify-between bg-blue-700/30 rounded-2xl p-2 '>
                <div className='text-lg '>Hello this is a task</div>
                <p>2/4</p>
                <p>Focus</p>
              </div>
            </ul>
          </div>
        </div>
    </div>
  )
}

export default Todo