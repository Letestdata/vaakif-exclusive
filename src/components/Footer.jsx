import React from 'react';
import { Link } from 'react-router-dom';
import { SHOP_CONFIG } from '../data/products';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>VAAKIF</h3>
          <p>
            Premium artificial jewellery crafted with love. From traditional
            kundan sets to modern minimalist pieces — find your perfect sparkle.
          </p>
          <div className="footer-social">
            <a href={`https://wa.me/${SHOP_CONFIG.phoneClean}`} target="_blank" rel="noopener noreferrer">💬</a>
            <a href={`mailto:${SHOP_CONFIG.email}`}>📧</a>
            <a href={SHOP_CONFIG.amazonLink} target="_blank" rel="noopener noreferrer">🛒</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <a href="#products">Necklaces</a>
          <a href="#products">Earrings</a>
          <a href="#products">Bangles</a>
          <a href="#products">Rings</a>
          <a href="#products">Bracelets</a>
        </div>

        <div className="footer-col">
          <h4>Account</h4>
          <Link to="/orders">My Orders</Link>
          <Link to="/orders">Track Order</Link>
          <Link to="/orders">Download Invoice</Link>
          <Link to="/admin/login">Admin Panel</Link>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <a href={`tel:${SHOP_CONFIG.phone}`}>{SHOP_CONFIG.phone}</a>
          <a href={`mailto:${SHOP_CONFIG.email}`}>{SHOP_CONFIG.email}</a>
          <a href="#!">{SHOP_CONFIG.address}</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2025 Vaakif Enterprise. All rights reserved.</span>
        <div className="footer-marketplaces">
          <a href={SHOP_CONFIG.amazonLink} target="_blank" rel="noopener noreferrer">Amazon Store</a>
          <a href={SHOP_CONFIG.meeshoLink} target="_blank" rel="noopener noreferrer">Meesho Store</a>
        </div>
      </div>
    </footer>
  );
}