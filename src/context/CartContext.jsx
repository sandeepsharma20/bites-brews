import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Load initial cart state from localStorage
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('bites_brews_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Load initial theme state (default to dark mode for gourmet aesthetic)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('bites_brews_theme');
    return savedTheme ? savedTheme : 'dark';
  });

  // Notification state
  const [notification, setNotification] = useState({
    show: false,
    message: '',
    type: 'success', // 'success', 'info', 'error'
  });

  // Persist cart changes
  useEffect(() => {
    localStorage.setItem('bites_brews_cart', JSON.stringify(cart));
  }, [cart]);

  // Handle HTML document class updates on theme change
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('bites_brews_theme', theme);
  }, [theme]);

  // Trigger Toast Notification
  const triggerNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    // Auto-hide after 3 seconds
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  // Toggle Theme
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  // Add Item to Cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        triggerNotification(`Increased quantity of ${product.name} in cart!`, 'info');
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      triggerNotification(`${product.name} added to cart!`, 'success');
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove Item from Cart
  const removeFromCart = (productId) => {
    const itemToRemove = cart.find((item) => item.id === productId);
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    if (itemToRemove) {
      triggerNotification(`${itemToRemove.name} removed from cart.`, 'info');
    }
  };

  // Update Item Quantity
  const updateQuantity = (productId, action) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === productId) {
            const newQuantity = action === 'increment' ? item.quantity + 1 : item.quantity - 1;
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0) // Automatically remove if quantity drops to 0
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
    triggerNotification('Shopping cart cleared.', 'info');
  };

  // Computed values
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        theme,
        notification,
        toggleTheme,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        triggerNotification,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
