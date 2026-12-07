function Header({ cartCount }) {
  return (
    <header className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          ShopReact
        </h1>

        <div className="flex items-center gap-2 bg-indigo-700 px-4 py-2 rounded-xl">
          <span className="text-xl">🛒</span>
          <span className="font-semibold">
            Carrinho ({cartCount})
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;