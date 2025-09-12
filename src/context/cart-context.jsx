import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

// Cart item shape: { id, title, pricePence, quantity }
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart:v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cart:v1', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addItem = (dish, qty = 1) => {
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === dish.id);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + qty };
        return copy;
      }
      return [
        ...prev,
        {
          id: dish.id,
          title: dish.title,
          pricePence: dish.pricePence,
          imageUrl: dish.imageUrl,
          imageAlt: dish.imageAlt,
          quantity: qty,
        },
      ];
    });
  };

  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const increment = (id, delta = 1) => setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i));
  const decrement = (id, delta = 1) => setItems(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(0, i.quantity - delta) } : i).filter(i => i.quantity > 0));
  const clear = () => setItems([]);

  const totals = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalPence = items.reduce((sum, i) => sum + i.pricePence * i.quantity, 0);
    return { count, subtotalPence };
  }, [items]);

  const value = useMemo(() => ({
    items,
    addItem,
    removeItem,
    increment,
    decrement,
    clear,
    count: totals.count,
    subtotalPence: totals.subtotalPence,
  }), [items, totals]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
