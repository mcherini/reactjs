import { useCart } from "../context/CartContext";

export default function CartWidget() {
  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      🛒 <span>{totalItems}</span>
    </div>
  );
}
