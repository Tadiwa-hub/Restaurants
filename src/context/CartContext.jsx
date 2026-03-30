import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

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

  const clearCart = () => {
    setCart([]);
    setCustomerName('');
    setArrivalTime('');
  };

  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const formatWhatsAppMessage = (whatsappNumber) => {
    if (cart.length === 0) return '';
    let msg = `🍽️ *New Reservation Pre-order*\n\n`;
    msg += `👤 *Name:* ${customerName || 'Not provided'}\n`;
    msg += `⏰ *Arrival Time:* ${arrivalTime || 'Not provided'}\n\n`;
    msg += `*Order Details:*\n`;
    cart.forEach(item => {
      msg += `• ${item.quantity}x ${item.name}\n`;
    });
    msg += `\n___\n*Total: $${getTotalPrice().toFixed(2)}*\n\nPlease confirm my reservation. Thank you!`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const value = {
    cart,
    customerName,
    setCustomerName,
    arrivalTime,
    setArrivalTime,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    deleteFromCart,
    clearCart,
    getTotalItems,
    getTotalPrice,
    formatWhatsAppMessage
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
