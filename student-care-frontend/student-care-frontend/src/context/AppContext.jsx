import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  // Cart state with LocalStorage synchronization
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('studentcare_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // User Profile state with LocalStorage synchronization
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('studentcare_user');
      return savedUser ? JSON.parse(savedUser) : {
        name: 'Roshni Singh',
        studentId: 'SC24001',
        email: 'roshni.singh@studentcare.edu',
        cgpa: '8.51'
      };
    } catch {
      return {
        name: 'Roshni Singh',
        studentId: 'SC24001',
        email: 'roshni.singh@studentcare.edu',
        cgpa: '8.51'
      };
    }
  });

  // Save to LocalStorage whenever cart changes
  useEffect(() => {
    try {
      localStorage.setItem('studentcare_cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  }, [cart]);

  // Save to LocalStorage whenever user changes
  useEffect(() => {
    try {
      localStorage.setItem('studentcare_user', JSON.stringify(user));
    } catch (error) {
      console.error('Failed to save user to localStorage', error);
    }
  }, [user]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: (item.qty || 1) + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, user, setUser }}>
      {children}
    </AppContext.Provider>
  );
}