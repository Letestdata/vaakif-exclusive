import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Hero3D from './components/Hero3D';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import CartModal from './components/CartModal';
import CheckoutModal from './components/CheckoutModal';
import SuccessModal from './components/SuccessModal';
import OrdersPage from './components/OrdersPage';
import InvoicePreview from './components/InvoicePreview';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [lastOrderId, setLastOrderId] = useState('');

  const handleOrderSuccess = (orderId) => {
    setCheckoutOpen(false);
    setLastOrderId(orderId);
    setSuccessOpen(true);
  };

  return (
    <>
      <TopBar />
      <Header
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <Hero3D />
      <CategoryFilter
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      <ProductGrid
        activeCategory={activeCategory}
        searchQuery={searchQuery}
      />
      <Footer />
      <FloatingButtons onCartClick={() => setCartOpen(true)} />
      <CartModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={handleOrderSuccess}
      />
      <SuccessModal
        isOpen={successOpen}
        onClose={() => setSuccessOpen(false)}
        orderId={lastOrderId}
      />
    </>
  );
}

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/orders" element={<><TopBar /><Header onCartClick={() => {}} searchQuery="" setSearchQuery={() => {}} /><OrdersPage /><Footer /></>} />
        <Route path="/invoice/:orderId" element={<InvoicePreview />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/*" element={<AdminPanel />} />
      </Routes>
    </div>
  );
}

export default App;