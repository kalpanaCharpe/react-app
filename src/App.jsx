import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `https://dummyjson.com/products?limit=12&skip=${Math.floor(
          Math.random() * 50
        )}`
      );

      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addToCart = product => {
    if (!cart.find(item => item.id === product.id)) {
      setCart([...cart, product]);
    }
  };

  const toggleWishlist = id => {
    setWishlist(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Product Store</h1>
        <div className="actions">
          <button onClick={fetchProducts}>🔄 Refresh</button>
          <div className="cart">🛒 {cart.length}</div>
        </div>
      </div>

      {loading && <p className="status">Loading products...</p>}
      {error && <p className="status error">{error}</p>}

      <div className="grid">
        {!loading &&
          !error &&
          products.map(p => (
            <div className="card" key={p.id}>
              <img src={p.thumbnail} alt={p.title} />

              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.description.slice(0, 60)}...</p>

                <div className="bottom">
                  <span className="price">${p.price}</span>

                  <div className="buttons">
                    <button
                      className="cart-btn"
                      onClick={() => addToCart(p)}
                    >
                      Add
                    </button>

                    <button
                      className={`wish ${
                        wishlist.includes(p.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(p.id)}
                    >
                      ♥
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
