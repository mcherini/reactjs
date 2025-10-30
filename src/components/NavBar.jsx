import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
        padding: "0.75rem 1rem",
        borderBottom: "1px solid #eee",
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
        <strong>Tienda Coder</strong>
      </Link>

      {/* Links */}
      <div style={{ display: "flex", gap: "1rem" }}>
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/category/indumentaria">Indumentaria</NavLink>
        <NavLink to="/category/calzado">Calzado</NavLink>
        <NavLink to="/category/accesorios">Accesorios</NavLink>
      </div>

      {/* Carrito */}
      <Link to="/cart" aria-label="Ir al carrito">
        <CartWidget />
      </Link>
    </nav>
  );
}
