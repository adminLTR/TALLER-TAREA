import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-4">Contador de Clicks</h2>
      <p className="text-3xl text-blue-600 mb-4">{count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600"
      >
        Click
      </button>
      <button
        onClick={() => setCount(0)}
        className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
      >
        Reiniciar
      </button>
    </div>
  );
}
