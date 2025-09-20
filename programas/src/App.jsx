import { useState } from "react";
import Counter from "./components/Counter";
import TodoList from "./components/TodoList";

function App() {
  const [tab, setTab] = useState("counter");

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow rounded-lg">
      <div className="flex border-b">
        <button
          onClick={() => setTab("counter")}
          className={`flex-1 py-2 ${tab === "counter" ? "bg-blue-500 text-white" : "bg-gray-100"}`}
        >
          Contador
        </button>
        <button
          onClick={() => setTab("todo")}
          className={`flex-1 py-2 ${tab === "todo" ? "bg-blue-500 text-white" : "bg-gray-100"}`}
        >
          Tareas
        </button>
      </div>

      {/* En vez de condicional, mostramos ambos y solo ocultamos el que no toca */}
      <div style={{ display: tab === "counter" ? "block" : "none" }}>
        <Counter />
      </div>
      <div style={{ display: tab === "todo" ? "block" : "none" }}>
        <TodoList />
      </div>
    </div>
  );
}


export default App;
