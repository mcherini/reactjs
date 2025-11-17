import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

export default function ItemDetail({ item }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [stock, setStock] = useState(item.stock ?? 0);

  useEffect(() => {
    setStock(item.stock ?? 0);
    setQty(1);
  }, [item?.id, item?.stock]);

  const inc = () => setQty((q) => Math.min(q + 1, stock));
  const dec = () => setQty((q) => Math.max(1, q - 1));

  const handleAdd = async () => {
    if (!item?.id || stock <= 0 || qty <= 0) return;
    await addItem(item, qty);
    setQty(1);
  };

  return (
    <div style={{ padding: 16, textAlign: "center" }}>
      {item.imageUrl && (
        <img
          src={item.imageUrl}
          alt={item.title}
          style={{
            width: 320,
            borderRadius: 12,
            marginBottom: 16,
            objectFit: "cover",
          }}
        />
      )}
      <h2>{item.title}</h2>
      <p style={{ fontSize: 18 }}>${item.price.toLocaleString()}</p>
      {item.description && (
        <p style={{ maxWidth: 400, margin: "8px auto", fontSize: 15 }}>
          {item.description}
        </p>
      )}
      <p>Stock: {stock}</p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          marginTop: 12,
        }}
      >
        <button onClick={dec} disabled={qty <= 1 || stock <= 0}>
          -
        </button>
        <span>{qty}</span>
        <button onClick={inc} disabled={qty >= stock || stock <= 0}>
          +
        </button>
      </div>
      <button
        style={{ marginTop: 12 }}
        onClick={handleAdd}
        disabled={stock === 0}
      >
        Agregar al carrito
      </button>
    </div>
  );
}
