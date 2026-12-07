import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="bg-white rounded-2xl shadow-md p-6 mb-8">

      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Exercício: Contador React
      </h2>

      <p className="text-4xl font-bold text-indigo-600 text-center my-5">
        {count}
      </p>

      <div className="flex justify-center gap-4">

        <button
          onClick={() => setCount(count - 1)}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-xl"
        >
          - Diminuir
        </button>

        <button
          onClick={() => setCount(count + 1)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl"
        >
          + Aumentar
        </button>

      </div>

      <p className="text-sm text-gray-500 text-center mt-4">
        Cada clique atualiza o estado e provoca uma nova renderização.
      </p>

    </section>
  );
}

export default Counter;