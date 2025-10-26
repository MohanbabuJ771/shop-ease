import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Cart({ cartItems, removeFromCart, updateQuantity, getTotalAmount }) {
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <main className="container">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/" className="btn btn-primary">Continue Shopping</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>Shopping Cart</h1>
      
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.imageUrl} alt={item.name} />
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p className="price">${item.price.toFixed(2)}</p>
            </div>
            <div className="cart-item-actions">
              <div className="quantity-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <button 
                className="btn-remove"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
            <div className="cart-item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Order Summary</h2>
        <div className="summary-row">
          <span>Total Items:</span>
          <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        <div className="summary-row total">
          <span>Total Amount:</span>
          <span>${getTotalAmount().toFixed(2)}</span>
        </div>
        <button 
          className="btn btn-primary btn-block"
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </button>
        <Link to="/" className="continue-shopping">Continue Shopping</Link>
      </div>
    </main>
  );
}

export default Cart;
