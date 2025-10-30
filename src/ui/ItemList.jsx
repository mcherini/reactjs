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
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 12,
            textAlign: "center",
          }}
        >
          {/* ✅ Imagen desde Firestore (Imgur) */}
          {p.imageUrl && (
            <img
              src={p.imageUrl}
              alt={p.title}
              style={{
                width: "100%",
                height: 180,
                objectFit: "cover",
                borderRadius: 8,
                marginBottom: 8,
              }}
            />
          )}
          <h3 style={{ margin: "8px 0" }}>{p.title}</h3>
          <p>${p.price.toLocaleString()}</p>
          <Link
            to={`/item/${p.id}`}
            style={{
              display: "inline-block",
              marginTop: 8,
              textDecoration: "none",
              color: "#1976d2",
            }}
          >
            Ver detalle
          </Link>
        </div>
      ))}
    </div>
  );
}
