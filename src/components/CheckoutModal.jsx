import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG } from '../data/products';

export default function CheckoutModal({ isOpen, onClose, onSuccess }) {
  const { cart, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', instructions: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const buildOrderText = () => {
    let text = '═══ ORDER DETAILS ═══\n\n';
    cart.forEach(item => {
      text += `• ${item.name} × ${item.qty} = ₹${item.price * item.qty}\n`;
    });
    text += `\n═══════════════════\nGRAND TOTAL: ₹${cartTotal}\n═══════════════════`;
    text += `\n\nCUSTOMER:\n`;
    text += `Name: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}`;
    if (form.instructions) text += `\nInstructions: ${form.instructions}`;
    return text;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) return;
    setLoading(true);

    const orderId = 'VAK' + Date.now().toString(36).toUpperCase();
    const orderSummary = buildOrderText();

    // Save to database
    try {
      await fetch(`${SHOP_CONFIG.apiBase}/orders.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: orderId,
          customer_name: form.name,
          customer_phone: form.phone,
          customer_address: form.address,
          special_instructions: form.instructions,
          items: cart,
          total: cartTotal,
          order_summary: orderSummary
        })
      });
    } catch (err) {
      console.log('DB save failed, continuing with email:', err);
    }

    // Send email via Formspree
    try {
      const formData = new FormData();
      formData.append('_subject', `🛒 New Order #${orderId} — Vaakif Enterprise`);
      formData.append('Order ID', orderId);
      formData.append('Customer Name', form.name);
      formData.append('Customer Phone', form.phone);
      formData.append('Delivery Address', form.address);
      formData.append('Special Instructions', form.instructions || 'None');
      formData.append('Order Summary', orderSummary);
      formData.append('Grand Total', `₹${cartTotal}`);
      formData.append('_replyto', SHOP_CONFIG.email);

      await fetch(`https://formspree.io/f/${SHOP_CONFIG.formspreeId}`, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      });
    } catch (err) {
      console.log('Formspree failed:', err);
    }

    clearCart();
    setForm({ name: '', phone: '', address: '', instructions: '' });
    setLoading(false);
    onSuccess(orderId);
  };

  if (!isOpen) return null;

  return (
    <div className={`checkout-modal-wrap ${isOpen ? 'open' : ''}`}>
      <div className="checkout-bg" onClick={onClose} />
      <div className="checkout-panel">
        <button className="checkout-panel-close" onClick={onClose}>✕</button>
        <div className="checkout-title">📋 Place Your Order</div>
        <div className="checkout-subtitle">
          Fill in your details — we'll confirm via WhatsApp
        </div>

        <div className="order-summary-box">
          <h4>📦 Order Summary</h4>
          {cart.map(item => (
            <div key={item.id} className="os-line">
              <span>{item.name} × {item.qty}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
          <div className="os-total-line">
            <span>Grand Total</span>
            <span>₹{cartTotal}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your Name <span className="required">*</span></label>
            <input
              type="text" name="name" value={form.name}
              onChange={handleChange} placeholder="Full name" required
            />
          </div>
          <div className="form-group">
            <label>Phone Number <span className="required">*</span></label>
            <input
              type="tel" name="phone" value={form.phone}
              onChange={handleChange} placeholder="WhatsApp number" required
            />
          </div>
          <div className="form-group">
            <label>Delivery Address <span className="required">*</span></label>
            <textarea
              name="address" value={form.address}
              onChange={handleChange} placeholder="Complete delivery address" required
            />
          </div>
          <div className="form-group">
            <label>Special Instructions <span style={{ fontWeight: 400, color: 'var(--gray-400)' }}>(optional)</span></label>
            <textarea
              name="instructions" value={form.instructions}
              onChange={handleChange} placeholder="Any special requests..." rows={2}
            />
          </div>
          <button type="submit" className="place-order-btn" disabled={loading}>
            {loading ? '⏳ Placing Order...' : '✅ Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
}