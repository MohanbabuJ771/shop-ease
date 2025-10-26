const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const api = {
  async getProducts() {
    const response = await fetch(`${API_BASE_URL}/products`);
    return response.json();
  },

  async getProductById(id) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    return response.json();
  },

  async getCart(userId) {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}`);
    return response.json();
  },

  async addToCart(cartItem) {
    const response = await fetch(`${API_BASE_URL}/cart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cartItem)
    });
    return response.json();
  },

  async removeFromCart(id) {
    await fetch(`${API_BASE_URL}/cart/${id}`, {
      method: 'DELETE'
    });
  },

  async clearCart(userId) {
    await fetch(`${API_BASE_URL}/cart/clear/${userId}`, {
      method: 'DELETE'
    });
  },

  async createOrder(order) {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    return response.json();
  },

  async getOrders(userId) {
    const response = await fetch(`${API_BASE_URL}/orders/user/${userId}`);
    return response.json();
  },

  async processPayment(amount) {
    const response = await fetch(`${API_BASE_URL}/payment/process`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount })
    });
    return response.json();
  }
};

export default api;
