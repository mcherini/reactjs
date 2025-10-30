import { createContext, useContext, useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addItem = (item, quantity) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p
        );
      }
      return [...prev, { ...item, quantity, originalStock: item.stock }];
    });
  };

  const removeItem = async (id) => {
    const product = cart.find((p) => p.id === id);
    if (product) {
      try {
        const docRef = doc(db, "products", id);
        await updateDoc(docRef, { stock: product.originalStock });
      } catch (error) {
        console.error("Error restaurando stock:", error);
      }
    }
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const clearCart = async (restoreStock = true) => {
    if (restoreStock) {
      try {
        for (const p of cart) {
          const docRef = doc(db, "products", p.id);
          await updateDoc(docRef, { stock: p.originalStock });
        }
      } catch (error) {
        console.error("Error restaurando stock:", error);
      }
    }
    setCart([]);
  };

  const totalQuantity = cart.reduce((acc, p) => acc + p.quantity, 0);
  const totalPrice = cart.reduce((acc, p) => acc + p.price * p.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clearCart,
        totalQuantity,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
