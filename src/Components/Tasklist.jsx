// Tasklist.jsx (replace or keep existing but ensure class names match)
export default function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    const updatedTask = { ...tasks[index], completed: !tasks[index].completed };
    updateTask(updatedTask, index);
  }
  return (
    <ul className='task-list'>
      {tasks.map((task, index) => (
        <li key={index} className={task.completed ? 'completed' : ''}>
          <div className="task-left">
            <span className="task-title">{task.text}</span>
            <small className="task-meta">({task.priority}, {task.category})</small>
          </div>

          <div className="task-actions">
            <button onClick={() => toggleComplete(index)}>{task.completed ? "Undo" : "Complete"}</button>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  )
}
