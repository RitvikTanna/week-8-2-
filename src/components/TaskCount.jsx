import React from 'react'

function TaskCount({count}) {
  return (
    <div className="bg-blue-100 p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold">Total Tasks: {count}</h3>
    </div>
  )
}

export default TaskCount
