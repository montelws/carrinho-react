function Cart({ cart, onRemove, total }) {
  return (
    <section className="bg-white rounded-2xl shadow-md p-6">

      <h2 className="text-2xl font-bold text-gray-800 mb-5">
        🛒 Meu Carrinho
      </h2>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          Seu carrinho está vazio.
        </p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-4"
            >
              <div>
                <h3 className="font-semibold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                  })}
                </p>
              </div>

              <button
                onClick={() => onRemove(item.id)}
                className="bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200 transition"
              >
                Remover
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="border-t mt-5 pt-5 flex justify-between items-center">
        <span className="font-bold text-gray-700">
          Total:
        </span>

        <span className="text-2xl font-bold text-indigo-600">
          {total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </span>
      </div>

    </section>
  );
}

export default Cart;