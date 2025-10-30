import { useState } from "react";
import { useCart } from "../context/CartContext";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export default function ItemDetail({ item }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [updating, setUpdating] = useState(false);

  const handleAddToCart = async () => {
    if (quantity > item.stock) {
      alert("No hay suficiente stock disponible");
      return;
    }

    const newStock = item.stock - quantity;
    const docRef = doc(db, "products", item.id);

    try {
      setUpdating(true);
      await updateDoc(docRef, { stock: newStock });
      addItem(item, quantity);
      alert("Producto agregado al carrito");
      item.stock = newStock;
    } catch (error) {
      console.error("Error actualizando stock:", error);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>{item.title}</h2>
      <p>Precio: ${item.price.toLocaleString()}</p>
      <p>{item.description}</p>
      <p>Stock disponible: {item.stock}</p>

      <div style={{ marginTop: 16 }}>
        <label>
          Cantidad:
          <input
            type="number"
            min="1"
            max={item.stock}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            style={{ width: 60, marginLeft: 8 }}
          />
        </label>
      </div>

      {item.stock > 0 ? (
        <button
          onClick={handleAddToCart}
          disabled={updating}
          style={{ marginTop: 16 }}
        >
          {updating ? "Actualizando..." : "Agregar al carrito"}
        </button>
      ) : (
        <p style={{ color: "red" }}>Sin stock</p>
      )}
    </div>
  );
}
