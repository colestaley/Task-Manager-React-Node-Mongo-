import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Fetch tasks from backend
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    fetch("http://localhost:3000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Error fetching tasks:", err));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask) return;

    fetch("http://localhost:3000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    })
      .then((res) => res.json())
      .then((data) => {
        setTasks([...tasks, data]);
        setNewTask("");
      })
      .catch((err) => console.error("Error adding task:", err));
  };

  const toggleCompleted = (task) => {
    fetch(`http://localhost:3000/tasks/${task._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...task, completed: !task.completed }),
    })
      .then((res) => res.json())
      .then(() => fetchTasks())
      .catch((err) => console.error("Error updating task:", err));
  };

  const deleteTask = (taskId) => {
    fetch(`http://localhost:3000/tasks/${taskId}`, { method: "DELETE" })
      .then(() => fetchTasks())
      .catch((err) => console.error("Error deleting task:", err));
  };

  return (
    <div className="App">
      <h1>Task Manager</h1>

      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li
            key={task._id}
            className={task.completed ? "completed" : ""}
            style={{ opacity: 0, animation: "fadeIn 0.5s forwards" }}
          >
            {task.title}
            <span className="task-buttons">
              <button onClick={() => toggleCompleted(task)}>
                {task.completed ? "Undo" : "Done"}
              </button>
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
