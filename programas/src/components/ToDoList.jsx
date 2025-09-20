import { useState, useEffect } from "react";

export default function TodoList() {
  const [task, setTask] = useState("");

  // 👉 inicializamos desde localStorage al montar
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  // 👉 cada vez que cambia, lo guardamos
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const removeTask = (t) => {
    setTasks(tasks.filter((item) => item !== t));
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4 text-center">Lista de Tareas</h2>
      <div className="flex mb-4">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 border px-2 py-1 rounded-l"
          placeholder="Escribe una tarea..."
        />
        <button
          onClick={addTask}
          className="bg-green-500 text-white px-4 py-1 rounded-r hover:bg-green-600"
        >
          Agregar
        </button>
      </div>
      <ul>
        {tasks.map((t, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-gray-100 p-2 mb-2 rounded"
          >
            {t}
            <button
              onClick={() => removeTask(t)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
