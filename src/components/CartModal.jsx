import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartModal({ isOpen, onClose, onCheckout }) {
  const { cart, updateQty, removeItem, cartTotal } = useCart();

  return (
    <>
      <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-modal ${isOpen ? 'open' : ''}`}>
        <div className="modal-header">
          <h2>🛒 Your Cart ({cart.length})</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div style={{ fontSize: 80, opacity: 0.15, marginBottom: 20 }}>🛒</div>
              <h3>Your cart is empty</h3>
              <p>Explore our beautiful jewellery collection!</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={e => {
                      e.target.src = `https://via.placeholder.com/72x72/f5f0e8/D4AF37?text=V`;
                    }}
                  />
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">₹{item.price} each</div>
                  <div className="cart-item-row">
                    <div className="cart-qty-controls">
                      <button onClick={() => updateQty(item.id, -1)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                    <span className="cart-item-subtotal">₹{item.price * item.qty}</span>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span className="label">Grand Total</span>
              <span className="amount">₹{cartTotal}</span>
            </div>
            <button className="checkout-btn" onClick={onCheckout}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}