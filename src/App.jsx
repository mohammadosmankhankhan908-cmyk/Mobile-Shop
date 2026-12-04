import { useMemo, useState } from "react";
import products from "./data/Products";
import "./App.css";
import logo from "./assets/logo.png"

/*
  OOP PILLARS USED IN THIS PROJECT
  1. Encapsulation: private fields (#id, #name, #items, etc.) + public getters.
  2. Inheritance: MobileProduct, LaptopProduct, ComputerProduct and
     HeadphonesProduct extend Product.
  3. Polymorphism: every child class overrides getProductType().
  4. Abstraction: Product is an abstract-style base class. Its
     getProductType() method must be implemented by child classes.
*/

/* Abstraction */
class Product {
  #id;
  #name;
  #category;
  #price;
  #description;
  #image;

  constructor(data) {
    if (new.target === Product) {
      throw new Error("Product is an abstract class. Create a specific product type.");
    }

    this.#id = data.id;
    this.#name = data.name ?? "Unnamed product";
    this.#category = data.category ?? "Other";
    this.#price = Number(data.price ?? 0);
    this.#description = data.description ?? "";
    this.#image = data.image || data.img || "";
  }

  // Public getters provide controlled access to private data.
  get id() { return this.#id; }
  get name() { return this.#name; }
  get category() { return this.#category; }
  get price() { return this.#price; }
  get description() { return this.#description; }
  get image() { return this.#image; }

  // Abstract-style method: subclasses must override this method.
  getProductType() {
    throw new Error("getProductType() must be implemented by a child class.");
  }

  getDetails() {
    return this.#description;
  }
}

/*   inheritnce */
class MobileProduct extends Product {
  getProductType() {
    return "Smartphone";
  }
}

class LaptopProduct extends Product {
  getProductType() {
    return "Portable computer";
  }
}

class ComputerProduct extends Product {
  getProductType() {
    return "Desktop computer";
  }
}

class HeadphonesProduct extends Product {
  getProductType() {
    return "Audio accessory";
  }
}

class OtherProduct extends Product {
  getProductType() {
    return "Tech accessory";
  }
}

/*
  Factory pattern:
  It chooses the correct child class from the product category.
  App does not need to know how each product subclass is constructed.
*/
class ProductFactory {
  static create(data) {
    const category = String(data.category || "").toLowerCase();

    if (category === "mobile") return new MobileProduct(data);
    if (category === "laptop") return new LaptopProduct(data);
    if (category === "computer") return new ComputerProduct(data);
    if (category === "headphones") return new HeadphonesProduct(data);

    return new OtherProduct(data);
  }
}


/*  ENCAPSULATION + COMPOSITION */
class ShoppingCart {
  #items;
  static #nextCartItemId = 1;

  constructor(items = []) {
    this.#items = items;
  }

  // Return a copy so outside code cannot directly mutate the private array.
  get items() {
    return this.#items.map((item) => ({ ...item }));
  }

  get count() {
    return this.#items.length;
  }

  get total() {
    return this.#items.reduce(
      (sum, item) => sum + item.product.price,
      0
    );
  }

  // Immutable operations return a new ShoppingCart instance.
  add(product) {
    const newItem = {
      cartId: ShoppingCart.#nextCartItemId++,
      product
    };

    return new ShoppingCart([...this.#items, newItem]);
  }

  remove(cartId) {
    return new ShoppingCart(
      this.#items.filter((item) => item.cartId !== cartId)
    );
  }
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => new ShoppingCart());
  const [cartOpen, setCartOpen] = useState(false);

  const categories = [
    "All",
    "Mobile",
    "Laptop",
    "Computer",
    "Headphones"
  ];

  // Convert plain product data objects into OOP product instances once.
  const productObjects = useMemo(
    () => products.map((item) => ProductFactory.create(item)),
    []
  );

  // const categoryImages = {
  //   Mobile:
  //     "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=85",
  //   Laptop:
  //     "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85",
  //   Computer:
  //     "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&q=85",
  //   Headphones:
  //     "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85"
  // };

  const filteredProducts = productObjects.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function addToCart(product) {
    setCart((previousCart) => previousCart.add(product));
    setCartOpen(true);
  }

  function removeFromCart(cartId) {
    setCart((previousCart) => previousCart.remove(cartId));
  }

  function getProductImage(product) {
    return (
      product.image || "./assets/hero.png"

    );
  }

  return (
    <div className={`app ${search.trim() ? "searching" : ""}`}>
      <nav className="navbar">
        <a className="logo-link" href="#top" aria-label="Store home">
          <img className="logo-image" src={logo} alt="Tech Store" />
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
        >🛒 Cart ({cart.count})</button>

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

            {cart.count === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.items.map(({ cartId, product }) => (
                    <div className="cart-item" key={cartId}>
                      <img src={getProductImage(product)} alt={product.name} />
                      <div className="cart-item-details">
                        <strong>{product.name}</strong>
                        <span> AF {product.price.toFixed(2)}</span>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeFromCart(cartId)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <strong>Total</strong>
                  <strong>AF {cart.total.toFixed(2)}</strong>
                </div>
              </>
            )}
          </div>
        )}
      </nav>

      <section className="hero" id="top">
        <div className="hero-content">
          <p className="hero-label">WELCOME TO Sayed Ali Sajjad Online Mobile And Computer Zoom</p>
          <h1>Discover The Future Of Technology</h1>

          <p>Explore smartphones, laptops, computers and premium accessories. </p>
          <button type="button" onClick={() => document.getElementById("products").scrollIntoView({ behavior: "smooth" })}>Shop Now</button>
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
                {/* Polymorphism: same method call, result depends on child class. */}
                <span>{product.category} · {product.getProductType()}</span>
                <h3>{product.name}</h3>
                <p>{product.getDetails()}</p>

                <div className="product-bottom">
                  <strong>AF {product.price.toFixed(2)}</strong>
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
        <h2>Sayed Ali Sajjad Shop</h2>
        <p>Technology at bast Quality</p>
        <p>© 2026 Syead Ali Sajjad All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
