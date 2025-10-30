import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeItem, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div>
        <h2>Carrito vacío</h2>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Carrito</h2>
      {cart.map((p) => (
        <div key={p.id}>
          <p>
            {p.title} - {p.quantity} x ${p.price.toLocaleString()}
          </p>
          <button onClick={() => removeItem(p.id)}>Eliminar</button>
        </div>
      ))}
      <h3>Total: ${totalPrice.toLocaleString()}</h3>
      <button onClick={clearCart}>Vaciar carrito</button>
      <Link to="/checkout">
        <button>Finalizar compra</button>
      </Link>
    </div>
  );
}
