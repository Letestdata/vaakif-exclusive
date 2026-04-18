import React from 'react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG } from '../data/products';

export default function FloatingButtons({ onCartClick }) {
  const { cartCount } = useCart();

  return (
    <>
      <a
        className="floating-wa"
        href={`https://wa.me/${SHOP_CONFIG.phoneClean}?text=Hi%20Vaakif%20Enterprise!%20I%20want%20to%20place%20an%20order.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          style={{ width: 28, height: 28 }}
          onError={e => { e.target.style.display = 'none'; e.target.parentElement.textContent = '💬'; }}
        />
      </a>
      <button className="floating-cart" onClick={onCartClick} aria-label="Open cart">
        🛒
        <span className={`floating-cart-badge ${cartCount > 0 ? 'visible' : ''}`}>
          {cartCount}
        </span>
      </button>
    </>
  );
}