import { useState } from "react";
import products from "./data/Products";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const categories = [
    "All",
    "Mobile",
    "Laptop",
    "Computer",
    "Headphones"
  ];

  // Fallback product photos. If a product has its own image/img property,
  // that image is used instead.
  const categoryImages = {
    Mobile:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=85",
    Laptop:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85",
    Computer:
      "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&q=85",
    Headphones:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85"
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function addToCart(product) {
    setCart((previousCart) => [...previousCart, product]);
    setCartOpen(true);
  }

  function removeFromCart(indexToRemove) {
    setCart((previousCart) =>
      previousCart.filter((_, index) => index !== indexToRemove)
    );
  }

  function getProductImage(product) {
    return (
      product.image ||
      product.img ||
      categoryImages[product.category] ||
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=85"
    );
  }

  const cartTotal = cart.reduce(
    (total, product) => total + Number(product.price || 0),
    0
  );

  return (
    <div className={`app ${search.trim() ? "searching" : ""}`}>
      <nav className="navbar">
        <a className="logo-link" href="#top" aria-label="Tech Store home">
          <img className="logo-image" src="/photo/logo.png" alt="Tech Store" />
        </a>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          type="button"
          className={`cart-count ${cartOpen ? "active" : ""}`}
          onClick={() => setCartOpen((isOpen) => !isOpen)}
          aria-expanded={cartOpen}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
            alt=""
          />
          Cart ({cart.length})
        </button>

        {cartOpen && (
          <div className="cart-panel">
            <div className="cart-panel-header">
              <h3>Your Cart</h3>
              <button
                type="button"
                className="close-cart"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                &times;
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((product, index) => (
                    <div className="cart-item" key={`${product.id}-${index}`}>
                      <img src={getProductImage(product)} alt={product.name} />
                      <div className="cart-item-details">
                        <strong>{product.name}</strong>
                        <span>${Number(product.price || 0).toFixed(2)}</span>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeFromCart(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <strong>Total</strong>
                  <strong>${cartTotal.toFixed(2)}</strong>
                </div>
              </>
            )}
          </div>
        )}
      </nav>

      <section className="hero" id="top">
        <div className="hero-content">
          <p className="hero-label">WELCOME TO TECHSTORE</p>
          <h1>Discover The Future Of Technology</h1>
          <p>
            Explore smartphones, laptops, computers
            and premium accessories.
          </p>
          <button
            type="button"
            onClick={() =>
              document.getElementById("products").scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Shop Now
          </button>
        </div>
      </section>

      <section className="products-section" id="products">
        <h2>Our Products</h2>

        <div className="categories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={getProductImage(product)} alt={product.name} />
              </div>

              <div className="product-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="product-bottom">
                  <strong>${product.price}</strong>
                  <button type="button" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-message">No products found.</p>
        )}
      </section>

      <footer>
        <h2>TechStore.</h2>
        <p>Technology at your fingertips.</p>
        <p>© 2026 TechStore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
