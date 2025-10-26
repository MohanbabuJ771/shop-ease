import React from 'react';
import { Link } from 'react-router-dom';

function OrderConfirmation({ orderDetails }) {
  if (!orderDetails) {
    return (
      <main className="container">
        <div className="confirmation-container">
          <h1>No Order Found</h1>
          <Link to="/" className="btn btn-primary">Go to Home</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      <div className="confirmation-container">
        <div className="success-icon">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="success-message">{orderDetails.message}</p>
        
        <div className="order-details">
          <h2>Order Details</h2>
          <div className="detail-row">
            <span>Order ID:</span>
            <span>#{orderDetails.orderId}</span>
          </div>
          <div className="detail-row">
            <span>Transaction ID:</span>
            <span>{orderDetails.transactionId}</span>
          </div>
          <div className="detail-row">
            <span>Amount Paid:</span>
            <span>${orderDetails.amount.toFixed(2)}</span>
          </div>
        </div>

        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </main>
  );
}

export default OrderConfirmation;
