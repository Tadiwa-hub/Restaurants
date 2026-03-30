import { useState } from 'react';

export function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(c => c.id === itemId ? { ...c, quantity: c.quantity - 1 } : c);
      }
      return prev.filter(c => c.id !== itemId);
    });
  };

  const deleteFromCart = (itemId) => {
    setCart(prev => prev.filter(c => c.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const formatWhatsAppMessage = () => {
    if (cart.length === 0) return '';
    let msg = "Hi, I'd like to place an order for my table:\n\n";
    cart.forEach(item => {
      msg += `• ${item.quantity}x ${item.name}\n`;
    });
    msg += `\n___\nTotal: $${getTotalPrice().toFixed(2)}\n\nPlease confirm my order. Thank you!`;
    return encodeURIComponent(msg);
  };

  return { cart, addToCart, removeFromCart, deleteFromCart, clearCart, getTotalItems, getTotalPrice, formatWhatsAppMessage };
}
