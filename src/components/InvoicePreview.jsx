import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SHOP_CONFIG } from '../data/products';
import { generateInvoicePDF } from './utils/pdfGenerator';

export default function InvoicePreview() {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="invoice-page" style={{ textAlign: 'center', padding: 60 }}>
        <h2>Invoice not found</h2>
        <p>Please access this page from the Orders section.</p>
        <button className="hero-btn hero-btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/orders')}>
          Go to Orders
        </button>
      </div>
    );
  }

  const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;

  return (
    <div className="invoice-page">
      <div className="invoice-actions">
        <button className="invoice-action-btn email" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <button className="invoice-action-btn pdf" onClick={() => generateInvoicePDF(order)}>
          ⬇ Download PDF
        </button>
      </div>

      <div className="invoice-container">
        <div className="invoice-header-bar">
          <div className="invoice-brand">
            <h2>VAAKIF</h2>
            <p>Enterprise — Premium Artificial Jewellery</p>
            <p>{SHOP_CONFIG.address}</p>
          </div>
          <div className="invoice-meta">
            <h3>INVOICE</h3>
            <p>#{order.order_id}</p>
            <p>{new Date(order.created_at).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'long', year: 'numeric'
            })}</p>
          </div>
        </div>

        <div className="invoice-body">
          <div className="invoice-parties">
            <div>
              <h4>From</h4>
              <p><strong>Vaakif Enterprise</strong></p>
              <p>{SHOP_CONFIG.address}</p>
              <p>{SHOP_CONFIG.phone}</p>
              <p>{SHOP_CONFIG.email}</p>
            </div>
            <div>
              <h4>Bill To</h4>
              <p><strong>{order.customer_name}</strong></p>
              <p>{order.customer_address}</p>
              <p>{order.customer_phone}</p>
            </div>
          </div>

          <table className="invoice-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th style={{ textAlign: 'right' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.qty}</td>
                  <td>₹{item.price}</td>
                  <td style={{ textAlign: 'right' }}>₹{item.price * item.qty}</td>
                </tr>
              ))}
              <tr className="total-row">
                <td colSpan={4}><strong>Grand Total</strong></td>
                <td style={{ textAlign: 'right' }}><strong>₹{order.total}</strong></td>
              </tr>
            </tbody>
          </table>

          <div style={{ fontSize: '0.82rem', color: 'var(--gray-400)', marginTop: 16 }}>
            <p><strong>Payment:</strong> Cash on Delivery / Online</p>
            <p><strong>Status:</strong> {order.status || 'Pending'}</p>
          </div>
        </div>

        <div className="invoice-footer-bar">
          Thank you for shopping with Vaakif Enterprise! 💎
          <br />
          {SHOP_CONFIG.phone} | {SHOP_CONFIG.email}
        </div>
      </div>
    </div>
  );
}