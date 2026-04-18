import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Header({ onCartClick, searchQuery, setSearchQuery }) {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="main-header">
      <div className="header-inner">
        <div className="header-left">
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <Link to="/" className="header-logo">
            <div className="header-logo-img" style={{
              background: 'linear-gradient(135deg, #D4AF37, #B8960C)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#000', fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: '1rem'
            }}> <img src="https://i.ibb.co/0RdV4hRH/vakif.png" alt='' style={{scale:'0.9', borderRadius: '20px'}}/> </div>
            <div>
              <h1>VAAKIF</h1>
              <div className="subtitle">Enterprise</div>
            </div>
          </Link>
        </div>

        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search jewellery, orders, invoices..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="header-actions">
          <Link to="/orders" className="header-action-btn" title="My Orders">📦</Link>
          <Link to="/admin/login" className="header-action-btn" title="Profile">👤</Link>
          <button className="header-action-btn" onClick={onCartClick} title="Cart">
            🛒
            <span className={`cart-badge ${cartCount > 0 ? 'visible' : ''}`}>
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}