// App.jsx  (replace your current App.jsx with this)
import { useState, useEffect } from 'react';
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import Progresstracker from './Components/Progresstracker'
import './Style.css'

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse tasks from localStorage:", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks((prev) => [...prev, task]);

  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index ));
  }

  const clearTasks = () => setTasks([]);

  return (
    <div className="App">         {/* <-- added container class */}
      <div className="page-top">
        <header>
          <h1>Trackify</h1>
          <p><i>Your friendly Task Manager</i></p>
        </header>
        <Taskform addTask={addTask} />
      </div>

      <Tasklist
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <Progresstracker tasks={tasks} />

      {tasks.length > 0 && (
        <button className='clear-btn' onClick={clearTasks}>
          clear All Tasks
        </button>
      )}
    </div>
  )
}
