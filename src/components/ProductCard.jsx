import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, updateQty, getItemQty } = useCart();
  const [animating, setAnimating] = useState(false);
  const qty = getItemQty(product.id);

  const handleAdd = () => {
    addToCart(product);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 600);
  };

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
  };

  return (
    <div className={`product-card ${animating ? 'added-anim' : ''}`}>
      <div className="product-img-wrap">
        <span className="product-category-badge">{product.category}</span>
        <button className="product-wishlist-btn" title="Add to wishlist">♡</button>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={e => {
            e.target.src = `https://via.placeholder.com/300x330/f5f0e8/D4AF37?text=${encodeURIComponent(product.name.split(' ')[0])}`;
          }}
        />
      </div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.desc}</div>
        <div className="product-rating">
          <span className="stars">{renderStars(product.rating)}</span>
          <span className="count">({product.reviews})</span>
        </div>
        <div className="product-bottom">
          <div className="product-price">
            ₹{product.price}
            {product.originalPrice && (
              <span className="original">₹{product.originalPrice}</span>
            )}
          </div>
          {qty === 0 ? (
            <button className="add-to-cart-btn" onClick={handleAdd}>
              + Add
            </button>
          ) : (
            <div className="qty-inline-controls">
              <button onClick={() => updateQty(product.id, -1)}>−</button>
              <span className="qty-num">{qty}</span>
              <button onClick={() => updateQty(product.id, 1)}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}