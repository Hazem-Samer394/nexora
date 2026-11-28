import React, { createContext, useState, useEffect, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  // بنجيب السلة من الـ Local Storage لو موجودة عشان متتمسحش لو عملت ريفريش
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("nexora_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // بنحفظ السلة في الـ Local Storage كل ما تتغير
  useEffect(() => {
    localStorage.setItem("nexora_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // إضافة منتج للسلة
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const isItemExist = prevItems.find((item) => item.id === product.id);
      if (isItemExist) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // تحديث الكمية
  const updateQuantity = (id, change) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item,
      ),
    );
  };

  // حذف منتج
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // تفريغ السلة
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
