import React from 'react';
import { Link } from 'react-router-dom';
import { SHOP_CONFIG } from '../data/products';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <ul className="topbar-links">
          <li><a href="#products">Best Sellers</a></li>
          <li><a href={SHOP_CONFIG.amazonLink} target="_blank" rel="noopener noreferrer">Amazon Store</a></li>
          <li><a href={SHOP_CONFIG.meeshoLink} target="_blank" rel="noopener noreferrer">Meesho Store</a></li>
          <li><Link to="/orders">Track Orders</Link></li>
          <li><a href={`https://wa.me/${SHOP_CONFIG.phoneClean}`} target="_blank" rel="noopener noreferrer">Customer Service</a></li>
        </ul>
        <div className="topbar-marquee">
          ✨ Free Shipping on Orders Above ₹499 | 📞 {SHOP_CONFIG.phone} | 📍 {SHOP_CONFIG.address}
        </div>
      </div>
    </div>
  );
}