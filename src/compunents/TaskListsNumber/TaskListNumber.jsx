import React from 'react'

const TaskListNumber = ({ data }) => {
  // Count tasks by status
  const newTasks = data.tasks.filter(task => task.newTask).length;
  const activeTasks = data.tasks.filter(task => task.active).length;
  const completedTasks = data.tasks.filter(task => task.completed).length;
  const failedTasks = data.tasks.filter(task => task.failed).length;

  return (
    <>
      <div className="mt-10 flex flex-wrap justify-between gap-5">
        {/* New Tasks */}
        <div className="h-40 w-[45%] bg-blue-400 rounded-xl py-6 px-9 shadow-lg transition-all duration-300 hover:scale-105">
          <h2 className="text-4xl font-bold text-white">{newTasks}</h2>
          <p className="text-lg text-white mt-2">New Tasks</p>
        </div>

        {/* Active Tasks */}
        <div className="h-40 w-[45%] bg-yellow-400 rounded-xl py-6 px-9 shadow-lg transition-all duration-300 hover:scale-105">
          <h2 className="text-4xl font-bold text-white">{activeTasks}</h2>
          <p className="text-lg text-white mt-2">Active Tasks</p>
        </div>

        {/* Completed Tasks */}
        <div className="h-40 w-[45%] bg-green-500 rounded-xl py-6 px-9 shadow-lg transition-all duration-300 hover:scale-105">
          <h2 className="text-4xl font-bold text-white">{completedTasks}</h2>
          <p className="text-lg text-white mt-2">Completed Tasks</p>
        </div>

        {/* Failed Tasks */}
        <div className="h-40 w-[45%] bg-red-500 rounded-xl py-6 px-9 shadow-lg transition-all duration-300 hover:scale-105">
          <h2 className="text-4xl font-bold text-white">{failedTasks}</h2>
          <p className="text-lg text-white mt-2">Failed Tasks</p>
        </div>
      </div>
    </>
  )
}

export default TaskListNumber
