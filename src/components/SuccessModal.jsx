import React from 'react';
import { SHOP_CONFIG } from '../data/products';

export default function SuccessModal({ isOpen, onClose, orderId }) {
  if (!isOpen) return null;

  const waMessage = encodeURIComponent(
    `Hi Vaakif Enterprise! I just placed Order #${orderId} on your website. Please confirm.`
  );

  return (
    <div className={`success-modal-wrap ${isOpen ? 'open' : ''}`}>
      <div className="success-bg" onClick={onClose} />
      <div className="success-panel">
        <div className="success-icon">🎉</div>
        <h2>Order Placed Successfully!</h2>
        <div className="order-id-display">#{orderId}</div>
        <p>
          <strong>Vaakif Enterprise</strong> will contact you on WhatsApp to confirm
          your order, availability, and delivery details.
        </p>
        <a
          className="wa-confirm-btn"
          href={`https://wa.me/${SHOP_CONFIG.phoneClean}?text=${waMessage}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 Chat on WhatsApp
        </a>
        <button className="success-close" onClick={onClose}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}