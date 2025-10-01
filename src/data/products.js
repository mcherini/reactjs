export const PRODUCTS = [
  {
    id: "1",
    title: "Remera Negra",
    price: 12000,
    category: "indumentaria",
    stock: 8,
  },
  {
    id: "2",
    title: "Zapatillas Pro",
    price: 65000,
    category: "calzado",
    stock: 5,
  },
  {
    id: "3",
    title: "Gorra Azul",
    price: 9000,
    category: "accesorios",
    stock: 20,
  },
  {
    id: "4",
    title: "Campera",
    price: 82000,
    category: "indumentaria",
    stock: 2,
  },
];

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export async function fetchProducts(categoryId) {
  await delay(600);
  return categoryId
    ? PRODUCTS.filter((p) => p.category === categoryId)
    : PRODUCTS;
}

export async function fetchProductById(id) {
  await delay(600);
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) throw new Error("Producto no encontrado");
  return prod;
}
