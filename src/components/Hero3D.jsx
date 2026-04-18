import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero3D() {
  return (
    <section className="hero-section">
      {/* Floating Particles */}
      <div className="hero-particles">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="hero-particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }} />
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-badge">✨ Premium Artificial Jewellery</span>
          <h2 className="hero-title">
            Discover <span className="gold">Timeless Elegance</span><br />
            Track Orders & Download Invoices
          </h2>
          <p className="hero-subtitle">
            Explore our exclusive collection of handcrafted artificial jewellery.
            Place orders online, track delivery, and download invoices instantly.
          </p>
          <div className="hero-buttons">
            <a href="#products" className="hero-btn hero-btn-primary">
              🛍️ Shop Collection
            </a>
            <Link to="/orders" className="hero-btn hero-btn-outline">
              📦 View Orders
            </Link>
          </div>
        </div>

        {/* 3D Rotating Logo */}
        <div className="hero-3d-logo">
          <div className="hero-glow" />
          <div className="logo-3d-container">
            <div className="logo-3d-ring" />
            <div className="logo-3d-ring" />
            <div className="logo-3d-ring" />
            <div className="logo-3d-face">
              <div className="logo-3d-text">VAAKIF</div>
              <div className="logo-3d-subtitle">Enterprise</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}