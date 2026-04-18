import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SHOP_CONFIG } from '../data/products';
import { generateInvoicePDF } from './utils/pdfGenerator';

export default function OrdersPage() {
  const [phone, setPhone] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const fetchOrders = async e => {
    e.preventDefault();
    if (!phone) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(
        `${SHOP_CONFIG.apiBase}/get_orders.php?phone=${encodeURIComponent(phone)}`
      );
      const data = await res.json();
      setOrders(data.orders || []);
    } catch {
      // Demo fallback data
      setOrders([
        {
          order_id: 'VAKDEMO001',
          created_at: new Date().toISOString(),
          status: 'Pending',
          total: 1247,
          items: [
            { name: 'Gold Plated Kundan Necklace Set', qty: 1, price: 599 },
            { name: 'Pearl Drop Jhumka Earrings', qty: 2, price: 249 },
            { name: 'Adjustable Butterfly Toe Ring Set', qty: 1, price: 149 }
          ],
          customer_name: 'Demo User',
          customer_phone: phone,
          customer_address: 'Supur, Idar, Gujarat'
        }
      ]);
    }
    setLoading(false);
  };

  const statusClass = s => {
    const map = { Pending: 'pending', Confirmed: 'confirmed', Delivered: 'delivered', Cancelled: 'cancelled' };
    return `order-card-status status-${map[s] || 'pending'}`;
  };

  return (
    <div className="orders-page">
      <h1>📦 My Orders</h1>
      <p className="subtitle">Enter your phone number to view your orders and download invoices</p>

      <form className="orders-phone-form" onSubmit={fetchOrders}>
        <input
          type="tel"
          placeholder="Enter your phone number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? '...' : 'Search'}
        </button>
      </form>

      {loading && <div className="spinner" />}

      {searched && !loading && orders.length === 0 && (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--gray-400)' }}>
          <p>No orders found for this phone number.</p>
        </div>
      )}

      {orders.map(order => (
        <div key={order.order_id} className="order-card">
          <div className="order-card-img">
            <img
              src="https://i.ibb.co/7tDFBjK/necklace1.jpg"
              alt="Order"
              loading="lazy"
              onError={e => { e.target.src = 'https://via.placeholder.com/64x64/f5f0e8/D4AF37?text=V'; }}
            />
          </div>
          <div className="order-card-info">
            <div className="order-card-id">#{order.order_id}</div>
            <div className="order-card-date">
              {new Date(order.created_at).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric'
              })}
              {' • '}₹{order.total}
            </div>
            <span className={statusClass(order.status)}>{order.status}</span>
          </div>
          <div className="order-card-actions">
            <button
              className="order-action-btn view"
              onClick={() => navigate(`/invoice/${order.order_id}`, { state: { order } })}
            >
              👁 View
            </button>
            <button
              className="order-action-btn download"
              onClick={() => generateInvoicePDF(order)}
            >
              📄 PDF
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}