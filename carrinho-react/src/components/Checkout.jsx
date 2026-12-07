import { useState } from "react";

function Checkout() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "") {
      setError("O campo nome é obrigatório!");
      setSuccess(false);
      return;
    }

    setError("");
    setSuccess(true);
  }

  return (
    <section className="bg-white rounded-2xl shadow-md p-6 mt-8">

      <h2 className="text-2xl font-bold text-gray-800 mb-5">
        Finalizar Compra
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-medium text-gray-700 mb-2">
            Nome completo
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
              setSuccess(false);
            }}
            placeholder="Digite seu nome"
            className={`w-full border rounded-xl p-3 outline-none ${
              error ? "border-red-500" : "border-gray-300"
            }`}
          />

          {error && (
            <p className="text-red-500 text-sm mt-2">
              {error}
            </p>
          )}
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-2">
            E-mail
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu e-mail"
            className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition"
        >
          Confirmar pedido
        </button>

        {success && (
          <p className="bg-green-100 text-green-700 p-3 rounded-xl text-center font-medium">
            Pedido realizado com sucesso!
          </p>
        )}

      </form>

    </section>
  );
}

export default Checkout;