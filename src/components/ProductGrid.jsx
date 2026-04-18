import React from 'react';
import PRODUCTS from '../data/products';
import ProductCard from './ProductCard';

export default function ProductGrid({ activeCategory, searchQuery }) {
  let filtered = PRODUCTS;

  if (activeCategory !== 'All') {
    filtered = filtered.filter(p => p.category === activeCategory);
  }

  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  return (
    <section className="products-section">
      <div className="products-header">
        <h2 className="products-title">
          {activeCategory === 'All' ? 'All Jewellery' : activeCategory}
        </h2>
        <span className="products-count">{filtered.length} products</span>
      </div>
      <div className="product-grid">
        {filtered.length > 0 ? (
          filtered.map(p => <ProductCard key={p.id} product={p} />)
        ) : (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: 60, color: 'var(--gray-400)' }}>
            <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.3 }}>🔍</div>
            <p>No products found. Try a different search or category.</p>
          </div>
        )}
      </div>
    </section>
  );
}