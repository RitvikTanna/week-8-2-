import React from 'react'
import { useForm } from "react-hook-form"

function AddTask({addNewTask}) {
    const {register ,handleSubmit, reset}=useForm();

    const OnFormSubmit=(taskobj)=>{
        console.log(taskobj);
        addNewTask(taskobj)
        reset();
    }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-bold mb-4">Add New Task</h3>
        <form onSubmit={handleSubmit(OnFormSubmit)} className="space-y-4">
            <div>
            <input type="text" {...register("taskname", {required: true})} placeholder="Enter task name" className='border border-gray-300 p-2 w-full rounded'/>
            </div>
            <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded">Add Task</button>
        </form>
      
    </div>
  )
}

export default AddTask
