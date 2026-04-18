import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vaakifCart')) || [];
    } catch { return []; }
  });
  const [toast, setToast] = useState({ show: false, message: '' });

  useEffect(() => {
    localStorage.setItem('vaakifCart', JSON.stringify(cart));
  }, [cart]);

  const showToast = useCallback((message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 2500);
  }, []);

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to cart`);
  }, [showToast]);

  const updateQty = useCallback((id, delta) => {
    setCart(prev => {
      const updated = prev.map(i => {
        if (i.id === id) return { ...i, qty: Math.max(0, i.qty + delta) };
        return i;
      }).filter(i => i.qty > 0);
      return updated;
    });
  }, []);

  const removeItem = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
    showToast('Item removed');
  }, [showToast]);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const getItemQty = useCallback((id) => {
    const item = cart.find(i => i.id === id);
    return item ? item.qty : 0;
  }, [cart]);

  return (
    <CartContext.Provider value={{
      cart, addToCart, updateQty, removeItem, clearCart,
      cartCount, cartTotal, getItemQty, toast
    }}>
      {children}
      <div className={`toast-notification ${toast.show ? 'show' : ''}`}>
        {toast.message}
      </div>
    </CartContext.Provider>
  );
}