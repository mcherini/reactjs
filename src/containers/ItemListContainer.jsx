import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchProducts } from "../data/products";
import ItemList from "../ui/ItemList";

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchProducts(categoryId)
      .then(setItems)
      .finally(() => setLoading(false));
  }, [categoryId]); // 👈 importante para actualizar al navegar

  if (loading) return <p style={{ padding: 16 }}>Cargando…</p>;
  return <ItemList items={items} />;
}
