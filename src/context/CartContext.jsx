import { createContext, useContext, useEffect, useState } from "react";
import { doc, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase/config";

const CartContext = createContext();
const STORAGE_KEY = "cart:v1";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const addItem = async (item, quantity) => {
    if (!item?.id || quantity <= 0) return;
    const ref = doc(db, "products", item.id);
    await updateDoc(ref, { stock: increment(-quantity) });
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p
        );
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const removeItem = async (id) => {
    const product = cart.find((p) => p.id === id);
    if (product) {
      const ref = doc(db, "products", id);
      await updateDoc(ref, { stock: increment(product.quantity) });
    }
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  const clearCart = async (restore = true) => {
    if (restore) {
      for (const p of cart) {
        const ref = doc(db, "products", p.id);
        await updateDoc(ref, { stock: increment(p.quantity) });
      }
    }
    setCart([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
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
