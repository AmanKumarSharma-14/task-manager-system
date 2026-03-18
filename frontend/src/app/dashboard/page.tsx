"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState("");

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : "";

  // ✅ Fetch tasks
  const getTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setTasks(res.data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  // ✅ Add task
  const addTask = async () => {
    await axios.post(
      "http://localhost:5000/tasks",
      { title },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setTitle("");
    getTasks();
  };

  // ✅ Delete task
  const deleteTask = async (id: string) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    getTasks();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      <input
        placeholder="New Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}