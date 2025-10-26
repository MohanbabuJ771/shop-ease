import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [orderDetails, setOrderDetails] = useState(null);

  const addToCart = (product, quantity = 1) => {
    const existingItem = cartItems.find(item => item.productId === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: Date.now(),
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: quantity,
        userId: 1
      }]);
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <Router>
      <div className="App">
        <header className="navbar">
          <div className="container">
            <Link to="/" className="logo">ShopEase</Link>
            <nav>
              <Link to="/">Home</Link>
              <Link to="/cart" className="cart-link">
                Cart ({cartItems.length})
              </Link>
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} />} />
          <Route path="/cart" element={
            <Cart 
              cartItems={cartItems}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              getTotalAmount={getTotalAmount}
            />
          } />
          <Route path="/checkout" element={
            <Checkout 
              cartItems={cartItems}
              getTotalAmount={getTotalAmount}
              clearCart={clearCart}
              setOrderDetails={setOrderDetails}
            />
          } />
          <Route path="/order-confirmation" element={
            <OrderConfirmation orderDetails={orderDetails} />
          } />
        </Routes>

        <footer className="footer">
          <div className="container">
            <p>&copy; 2025 ShopEase. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
