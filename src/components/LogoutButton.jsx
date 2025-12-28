import { useLocation, useNavigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductsContext";

export default function LogoutButton() {
  const { user, setUser } = useProducts();
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    // Log out user
    setUser(null);

    // Redirect to login page
    navigate("/login");
  }

  if (location.pathname === "/login") return null;
  if (!user) return null;

  return (
    <button
      onClick={handleLogout}
      className="fixed top-4 right-4 bg-white hover:bg-gray-50 text-red-600 font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl border border-red-200 z-50 transition-all duration-200 flex items-center gap-2 group"
    >
      <svg
        className="w-5 h-5 group-hover:rotate-12 transition-transform"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
        />
      </svg>
      Logout
    </button>
  );
}
