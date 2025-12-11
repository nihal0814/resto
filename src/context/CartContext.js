// src/context/CartContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

// Custom hook to use the context
export const useCart = () => {
  return useContext(CartContext);
};

// Provider component
export const CartProvider = ({ children }) => {
  // 1. Initialize state, try to get cart from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const localData = localStorage.getItem('cart');
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Could not parse cart data:", error);
      return [];
    }
  });

  // 2. Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // 3. Add item to cart
  const addToCart = (item) => {
    setCartItems(prevItems => {
      // Check if item is already in cart
      const existingItem = prevItems.find(i => i.id === item.id);

      if (existingItem) {
        // If yes, increase quantity
        return prevItems.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        // If no, add new item with quantity of 1
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  // 4. Remove item from cart
  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // 5. Clear the cart (after checkout)
  const clearCart = () => {
    setCartItems([]);
  };

  // 6. Calculate total price
  const cartTotal = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),
    0
  );

  // 7. Calculate total item count
  const cartItemCount = cartItems.reduce(
    (count, item) => count + item.quantity,
    0
  );

  // 7. Provide these values to all children
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    cartTotal,
    cartItemCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};