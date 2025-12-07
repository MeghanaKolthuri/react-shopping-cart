import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // -------------------------
  // ADD TO CART
  // -------------------------
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: Math.min(item.qty + 1, 5) }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // -------------------------
  // REMOVE ITEM
  // -------------------------
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // -------------------------
  // CLEAR ALL ITEMS
  // -------------------------
  const clearCart = () => setCartItems([]);

  // -------------------------
  // INCREASE QUANTITY
  // -------------------------
  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.min((item.qty || 1) + 1, 5) }
          : item
      )
    );
  };

  // -------------------------
  // DECREASE QUANTITY
  // -------------------------
  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max((item.qty || 1) - 1, 1) }
          : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQty,
        decreaseQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
