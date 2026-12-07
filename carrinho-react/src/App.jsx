import { useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Counter from "./components/Counter";
import Checkout from "./components/Checkout";

import products from "./data/products";

function App() {
  const [cart, setCart] = useState([]);
  const [addedProduct, setAddedProduct] = useState(null);

  function addToCart(product) {
    setCart([...cart, product]);
    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1000);
  }

  function removeFromCart(id) {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-100">

      <Header cartCount={cart.length} />

      <main className="max-w-7xl mx-auto px-6 py-10">

        <section className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">
            Bem-vindo à ShopReact
          </h1>

          <p className="text-gray-500 mt-3">
            Encontre os melhores produtos para você!
          </p>
        </section>

        <Counter />

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Nossos Produtos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id}>
                <ProductCard
                  product={product}
                  onAdd={addToCart}
                  added={addedProduct === product.id}
                />
              </div>
            ))}
          </div>
        </section>

        <Cart
          cart={cart}
          onRemove={removeFromCart}
          total={total}
        />

        <Checkout />

      </main>

      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 ShopReact - Desenvolvido com React e Tailwind CSS</p>
      </footer>

    </div>
  );
}

export default App;
