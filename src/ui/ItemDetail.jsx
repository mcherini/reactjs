import { useState } from "react";

export default function ItemDetail({ item }) {
  const [qty, setQty] = useState(1);
  const inc = () => setQty((q) => Math.min(q + 1, item.stock));
  const dec = () => setQty((q) => Math.max(1, q - 1));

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
      <p>Stock: {item.stock}</p>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          marginTop: 12,
        }}
      >
        <button onClick={dec}>-</button>
        <span>{qty}</span>
        <button onClick={inc}>+</button>
      </div>

      <button style={{ marginTop: 12 }}>Agregar al carrito</button>
    </div>
  );
}
