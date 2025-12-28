import { Navigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductsContext";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, isRestoring } = useProducts();

  // Wait until context restores user/cart
  if (isRestoring) return <p>Loading...</p>;

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
