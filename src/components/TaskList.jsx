import React from 'react'
import TaskItem from './TaskItem'

function TaskList({tasks}) {
    // if(tasks.length===0){
    // return <p className="text-gray-500">No tasks yet</p>
    // }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold mb-4">List of Tasks</h3>
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((taskobj, index) => (
              <li key={index} className="bg-gray-100 p-3 rounded text-lg">
                {taskobj.taskname}
              </li>
            ))}
          </ul>
        )}
    </div>
  )
}

export default TaskList
