
function ProductCard({ product, onAdd, added }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition">

      <div className="bg-indigo-50 rounded-xl h-40 flex items-center justify-center text-7xl mb-4">
        {product.emoji}
      </div>

      <p className="text-sm text-indigo-500 font-medium">
        {product.category}
      </p>

      <h3 className="text-lg font-bold text-gray-800 mt-1">
        {product.name}
      </h3>

      <p className="text-xl font-bold text-indigo-600 mt-3">
        {product.price.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL"
        })}
      </p>

      <button
        onClick={() => onAdd(product)}
        className={`w-full text-white font-semibold py-3 rounded-xl mt-4 transition ${
          added
            ? "bg-green-600"
            : "bg-indigo-600 hover:bg-indigo-700"
        }`}
      >
        {added ? "✓ Adicionado!" : "+ Adicionar ao carrinho"}
      </button>

    </div>
  );
}

export default ProductCard;
