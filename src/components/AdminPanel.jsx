import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SHOP_CONFIG } from '../data/products';
import { generateInvoicePDF } from './utils/pdfGenerator';

export default function AdminPanel() {
  const { admin, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ total: 0, revenue: 0, pending: 0, delivered: 0 });
  const [loading, setLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${SHOP_CONFIG.apiBase}/get_orders.php?all=1`);
      const data = await res.json();
      const ordersList = data.orders || [];
      setOrders(ordersList);
      setStats({
        total: ordersList.length,
        revenue: ordersList.reduce((s, o) => s + Number(o.total || 0), 0),
        pending: ordersList.filter(o => o.status === 'Pending').length,
        delivered: ordersList.filter(o => o.status === 'Delivered').length
      });
    } catch {
      // Demo data
      const demo = [
        {
          id: 1, order_id: 'VAKDEMO001', customer_name: 'Riya Patel',
          customer_phone: '9898937895', customer_address: 'Idar, Gujarat',
          total: 848, status: 'Pending', created_at: new Date().toISOString(),
          items: JSON.stringify([
            { name: 'Gold Plated Kundan Necklace Set', qty: 1, price: 599 },
            { name: 'Pearl Drop Jhumka Earrings', qty: 1, price: 249 }
          ])
        },
        {
          id: 2, order_id: 'VAKDEMO002', customer_name: 'Priya Shah',
          customer_phone: '9876543210', customer_address: 'Supur, Gujarat',
          total: 548, status: 'Delivered', created_at: new Date(Date.now() - 86400000).toISOString(),
          items: JSON.stringify([
            { name: 'Crystal Charm Rose Gold Bracelet', qty: 1, price: 299 },
            { name: 'Pearl Drop Jhumka Earrings', qty: 1, price: 249 }
          ])
        }
      ];
      setOrders(demo);
      setStats({ total: 2, revenue: 1396, pending: 1, delivered: 1 });
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }
    fetchOrders();
  }, [isAdmin, navigate, fetchOrders]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      await fetch(`${SHOP_CONFIG.apiBase}/update_order.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: orderId, status: newStatus })
      });
    } catch (err) { console.log('Status update failed locally:', err); }

    setOrders(prev => prev.map(o =>
      o.order_id === orderId ? { ...o, status: newStatus } : o
    ));
  };

  const handleSendEmail = async (order) => {
    const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
    let summary = `Invoice for Order #${order.order_id}\n\n`;
    items.forEach(i => { summary += `${i.name} × ${i.qty} = ₹${i.price * i.qty}\n`; });
    summary += `\nTotal: ₹${order.total}`;

    try {
      const formData = new FormData();
      formData.append('_subject', `📄 Invoice #${order.order_id} — Vaakif Enterprise`);
      formData.append('Invoice Details', summary);
      formData.append('Customer', `${order.customer_name} | ${order.customer_phone}`);
      await fetch(`https://formspree.io/f/${SHOP_CONFIG.formspreeId}`, {
        method: 'POST', body: formData, headers: { Accept: 'application/json' }
      });
      alert('Invoice email sent!');
    } catch { alert('Email sending failed'); }
  };

  if (!isAdmin) return null;

  const statusClass = s => {
    const map = { Pending: 'pending', Confirmed: 'confirmed', Delivered: 'delivered', Cancelled: 'cancelled' };
    return `order-card-status status-${map[s] || 'pending'}`;
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <h2>VAAKIF</h2>
          <span>Admin Panel</span>
        </div>
        <nav className="admin-sidebar-nav">
          {[
            { key: 'dashboard', icon: '📊', label: 'Dashboard' },
            { key: 'orders', icon: '📦', label: 'Orders' },
            { key: 'invoices', icon: '📄', label: 'Invoices' },
          ].map(tab => (
            <button
              key={tab.key}
              className={`admin-nav-item ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
          <button className="admin-nav-item" onClick={() => navigate('/')}>
            🏠 Store
          </button>
          <button className="admin-nav-item" onClick={() => { logout(); navigate('/'); }}>
            🚪 Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <>
            <h1 className="admin-page-title">📊 Dashboard</h1>
            <div className="admin-stats">
              <div className="stat-card">
                <div className="stat-icon">📦</div>
                <div className="stat-value">{stats.total}</div>
                <div className="stat-label">Total Orders</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">💰</div>
                <div className="stat-value">₹{stats.revenue.toLocaleString()}</div>
                <div className="stat-label">Total Revenue</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏳</div>
                <div className="stat-value">{stats.pending}</div>
                <div className="stat-label">Pending Orders</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-value">{stats.delivered}</div>
                <div className="stat-label">Delivered</div>
              </div>
            </div>

            <h2 style={{ fontSize: '1.1rem', marginBottom: 16 }}>Recent Orders</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map(o => (
                    <tr key={o.order_id}>
                      <td><strong>#{o.order_id}</strong></td>
                      <td>{o.customer_name}</td>
                      <td>₹{o.total}</td>
                      <td><span className={statusClass(o.status)}>{o.status}</span></td>
                      <td>{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <>
            <h1 className="admin-page-title">📦 All Orders</h1>
            {loading ? <div className="spinner" /> : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Phone</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.order_id}>
                        <td><strong>#{o.order_id}</strong></td>
                        <td>{o.customer_name}</td>
                        <td>{o.customer_phone}</td>
                        <td>₹{o.total}</td>
                        <td>
                          <select
                            className="admin-status-select"
                            value={o.status}
                            onChange={e => updateStatus(o.order_id, e.target.value)}
                          >
                            <option>Pending</option>
                            <option>Confirmed</option>
                            <option>Delivered</option>
                            <option>Cancelled</option>
                          </select>
                        </td>
                        <td>
                          <button
                            className="admin-action-btn view-btn"
                            onClick={() => navigate(`/invoice/${o.order_id}`, { state: { order: o } })}
                          >
                            👁 View
                          </button>
                          <button
                            className="admin-action-btn pdf-btn"
                            onClick={() => generateInvoicePDF(o)}
                          >
                            📄 PDF
                          </button>
                          <button
                            className="admin-action-btn email-btn"
                            onClick={() => handleSendEmail(o)}
                          >
                            📧 Email
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* Invoices Tab */}
        {activeTab === 'invoices' && (
          <>
            <h1 className="admin-page-title">📄 Invoice Management</h1>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Invoice ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.order_id}>
                      <td><strong>INV-{o.order_id}</strong></td>
                      <td>{o.customer_name}</td>
                      <td>₹{o.total}</td>
                      <td>{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
                      <td>
                        <button
                          className="admin-action-btn view-btn"
                          onClick={() => navigate(`/invoice/${o.order_id}`, { state: { order: o } })}
                        >
                          👁 Preview
                        </button>
                        <button
                          className="admin-action-btn pdf-btn"
                          onClick={() => generateInvoicePDF(o)}
                        >
                          ⬇ Download
                        </button>
                        <button
                          className="admin-action-btn email-btn"
                          onClick={() => handleSendEmail(o)}
                        >
                          📧 Send
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}