import React, { createContext, useContext, useState, useEffect } from 'react';
import { SHOP_CONFIG } from '../data/products';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('vaakifAdmin')) || null;
    } catch { return null; }
  });

  useEffect(() => {
    if (admin) localStorage.setItem('vaakifAdmin', JSON.stringify(admin));
    else localStorage.removeItem('vaakifAdmin');
  }, [admin]);

  const login = async (username, password) => {
    try {
      const res = await fetch(`${SHOP_CONFIG.apiBase}/admin_login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setAdmin(data.admin);
        return { success: true };
      }
      return { success: false, message: data.message };
    } catch {
      // Fallback local login for demo
      if (username === 'admin' && password === 'admin123') {
        setAdmin({ id: 1, username: 'admin', name: 'Vaakif Admin' });
        return { success: true };
      }
      return { success: false, message: 'Server not available. Use admin/admin123' };
    }
  };

  const logout = () => setAdmin(null);

  return (
    <AuthContext.Provider value={{ admin, login, logout, isAdmin: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}