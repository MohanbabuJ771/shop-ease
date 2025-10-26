import React, { useState } from 'react';

function ProductCard({ product, addToCart }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="stock">In Stock: {product.stock}</p>
        <button 
          className={`btn ${added ? 'btn-success' : 'btn-primary'}`}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {added ? 'Added!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
