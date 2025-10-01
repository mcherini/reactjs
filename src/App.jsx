import { Link, NavLink, Routes, Route } from "react-router-dom";
import ItemListContainer from "./containers/ItemListContainer";
import ItemDetailContainer from "./containers/ItemDetailContainer";

const CATS = [
  { id: "indumentaria", label: "Indumentaria" },
  { id: "calzado", label: "Calzado" },
  { id: "accesorios", label: "Accesorios" },
];

export default function App() {
  return (
    <div className="min-h-screen">
      <nav
        style={{
          display: "flex",
          gap: 16,
          padding: 12,
          borderBottom: "1px solid #eee",
        }}
      >
        <Link to="/">Tienda</Link>
        {CATS.map((c) => (
          <NavLink
            key={c.id}
            to={`/category/${c.id}`}
            style={({ isActive }) => ({
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            {c.label}
          </NavLink>
        ))}
      </nav>

      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/category/:categoryId" element={<ItemListContainer />} />
        <Route path="/item/:id" element={<ItemDetailContainer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ padding: 24 }}>
      <h2>404 – Página no encontrada</h2>
      <p>
        <Link to="/">Volver al catálogo</Link>
      </p>
    </div>
  );
}
