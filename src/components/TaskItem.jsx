function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="flex justify-between items-center bg-gray-800 text-white p-4 rounded-lg shadow">

      <div>
        <h3
          className={`text-lg font-semibold ${
            task.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </h3>

        <p className="text-sm">
          Priority: <span className="font-medium">{task.priority}</span>
        </p>

        <p className="text-sm">
          Status: {task.completed ? "Completed ✅" : "Pending ⏳"}
        </p>
      </div>

      <div className="flex gap-2">

        <button
          onClick={() => toggleTask(task.id)}
          className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded"
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskItem;