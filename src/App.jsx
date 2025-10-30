import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import ItemListContainer from "./containers/ItemListContainer";
import ItemDetailContainer from "./containers/ItemDetailContainer";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        {/* Catálogo general */}
        <Route path="/" element={<ItemListContainer greeting="Catálogo" />} />

        {/* Categorías */}
        <Route
          path="/category/:categoryId"
          element={<ItemListContainer greeting="Categoría" />}
        />

        {/* Detalle de producto */}
        <Route path="/item/:id" element={<ItemDetailContainer />} />

        {/* Carrito */}
        <Route path="/cart" element={<Cart />} />

        {/* Checkout */}
        <Route path="/checkout" element={<CheckoutForm />} />

        {/* Página no encontrada */}
        <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
      </Routes>
    </>
  );
}
