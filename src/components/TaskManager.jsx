
import AddTask from './AddTask'
import TaskCount from './TaskCount'
import TaskList from './TaskList'
import { useState } from "react";

function TaskManager() {

    let[Tasks,setTasks]=useState([]);

    //add newtask
    const addNewTask=(taskobj)=>{
        setTasks([...Tasks, taskobj])
    }

  return (
    <div>
        <h1 className=' flex justify-around text-5xl font-bold text-blue-600 mb-10 text-center'>Task Manager</h1>
        <div className="max-w-2xl mx-auto space-y-6">
            <AddTask addNewTask={addNewTask}/>
            <TaskCount count={Tasks.length}/>
            <TaskList tasks={Tasks}/>
        </div>
      
    </div>
  )
}

export default TaskManager
