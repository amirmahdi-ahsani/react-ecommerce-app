import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Login from "./pages/Login";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import CartIcon from "./components/CartIcon";
import ProtectedRoute from "./components/ProtectedRoute";
import LogoutButton from "./components/LogoutButton";
import { ProductsProvider, useProducts } from "./contexts/ProductsContext";

// Wrapper to conditionally show CartIcon based on path and authentication
function CartIconWrapper() {
  const { isAuthenticated } = useProducts();
  const location = useLocation();
  if (!isAuthenticated || location.pathname === "/login") return null;
  return <CartIcon />;
}

export default function App() {
  return (
    <BrowserRouter>
      <LogoutButton />
      <CartIconWrapper />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Login />} />

        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProtectedRoute>
              <ProductDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
