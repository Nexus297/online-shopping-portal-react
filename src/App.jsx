import { useState } from 'react'
import './App.css'

function App() {
  const [view, setView] = useState('home');
  const [cart, setCart] = useState([]);

  const products = [
    { 
      id: 1, 
      name: "Wireless Mouse", 
      price: 25, 
      image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80" 
    },
    { 
      id: 2, 
      name: "Mechanical Keyboard", 
      price: 120, 
      // UPDATED IMAGE URL
      image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80" 
    },
    { 
      id: 3, 
      name: "Curved Monitor", 
      price: 300, 
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80" 
    },
    { 
      id: 4, 
      name: "Wireless Headset", 
      price: 150, 
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" 
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="App">
      <nav className="navbar">
        {/* UPDATED TITLE */}
        <h1>Online Shopping Portal</h1>
        <div className="nav-buttons">
          <button className={view === 'home' ? 'active' : ''} onClick={() => setView('home')}>
            Home
          </button>
          <button className={view === 'cart' ? 'active' : ''} onClick={() => setView('cart')}>
             Cart ({cart.length})
          </button>
        </div>
      </nav>

      {view === 'home' ? (
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} />
              <div className="card-content">
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="cart-view">
          <h2>Your Shopping Cart</h2>
          {cart.length === 0 ? (
            <p className="empty-msg">Your cart is empty.</p>
          ) : (
            <div>
              <ul className="cart-list">
                {cart.map((item, index) => (
                  <li key={index} className="cart-item">
                    <div className="item-info">
                      <img src={item.image} alt={item.name} />
                      <span className="item-name">{item.name}</span>
                    </div>
                    <div className="item-action">
                      <span className="price">${item.price}</span>
                      <button 
                        className="remove-btn" 
                        onClick={() => removeFromCart(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="cart-footer">
                <h3 className="total">Total: ${cart.reduce((total, item) => total + item.price, 0)}</h3>
                <button className="back-btn" onClick={() => setView('home')}>Back to Shop</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App