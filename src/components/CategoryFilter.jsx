import React from 'react';
import { CATEGORIES } from '../data/products';

const CATEGORY_IMAGES = {
  All: "https://i.ibb.co/TxfxWkbg/dfffdr4-783c8a4d-e7fc-4c9d-9b4b-be984670ab4d.png",
  Necklaces: "https://i.ibb.co/9HFLcG9b/gold-jewelry-yellow-background-96696-1608.avif",
  Earrings: "https://i.ibb.co/5WRVJRLZ/6763622k-Yellow-gold-plated-Hoop-earring-1.jpg",
  Bangles: "https://i.ibb.co/99HPGRm8/IMG-8252.webp",
  Rings: "https://i.ibb.co/9mgZ3dKb/pngtree-yellow-diamond-ring-in-jewelry-box-luxury-engagement-image-21107610.webp",
  Bracelets: "https://i.ibb.co/wNXdFQJb/chic-gold-bracelet-on-a-dark-background-photo.jpg",
  "Hair Accessories": "https://i.ibb.co/QvmPWjGG/assorted-hair-accessories-23-2147778941.avif"
};

export default function CategoryFilter({ activeCategory, setActiveCategory }) {
  return (
    <section className="filters-section" id="products">
      <h3 className="filters-title">Shop by Category</h3>
      <div className="filters-row">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            <img
              src={CATEGORY_IMAGES[cat] || CATEGORY_IMAGES.All}
              alt={cat}
              loading="lazy"
              onError={e => { e.target.style.display = 'none'; }}
            />
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}