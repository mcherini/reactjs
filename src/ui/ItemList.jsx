import { Link } from "react-router-dom";

export default function ItemList({ items }) {
  if (!items.length)
    return <p style={{ padding: 16 }}>No hay productos en esta categoría.</p>;

  return (
    <div
      style={{
        display: "grid",
        gap: 16,
        gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))",
        padding: 16,
      }}
    >
      {items.map((p) => (
        <div
          key={p.id}
          style={{ border: "1px solid #ddd", borderRadius: 12, padding: 12 }}
        >
          {/* SIN IMAGEN */}
          <h3 style={{ margin: "8px 0" }}>{p.title}</h3>
          <p>${p.price.toLocaleString()}</p>
          <Link
            to={`/item/${p.id}`}
            style={{ display: "inline-block", marginTop: 8 }}
          >
            Ver detalle
          </Link>
        </div>
      ))}
    </div>
  );
}
