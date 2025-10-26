import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Checkout({ cartItems, getTotalAmount, clearCart, setOrderDetails }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  const handlePayment = async () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    setLoading(true);
    try {
      const totalAmount = getTotalAmount();
      const paymentResponse = await api.processPayment(totalAmount);
      
      if (paymentResponse.success) {
        const order = await api.createOrder({
          userId: 1,
          totalAmount: totalAmount,
          paymentStatus: 'SUCCESS',
          date: new Date().toISOString()
        });

        setOrderDetails({
          orderId: order.id,
          amount: totalAmount,
          transactionId: paymentResponse.transactionId,
          message: paymentResponse.message
        });

        clearCart();
        navigate('/order-confirmation');
      } else {
        setPaymentStatus({
          success: false,
          message: paymentResponse.message
        });
      }
    } catch (error) {
      console.error('Payment error:', error);
      setPaymentStatus({
        success: false,
        message: 'An error occurred during payment processing.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <h1>Checkout</h1>
      
      <div className="checkout-container">
        <div className="checkout-items">
          <h2>Order Summary</h2>
          {cartItems.map(item => (
            <div key={item.id} className="checkout-item">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="checkout-total">
            <strong>Total:</strong>
            <strong>${getTotalAmount().toFixed(2)}</strong>
          </div>
        </div>

        <div className="payment-section">
          <h2>Payment</h2>
          <p>Click the button below to process your payment (Mock Payment)</p>
          
          {paymentStatus && (
            <div className={`alert ${paymentStatus.success ? 'alert-success' : 'alert-error'}`}>
              {paymentStatus.message}
            </div>
          )}

          <button 
            className="btn btn-primary btn-block"
            onClick={handlePayment}
            disabled={loading || cartItems.length === 0}
          >
            {loading ? 'Processing...' : 'Pay Now'}
          </button>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
