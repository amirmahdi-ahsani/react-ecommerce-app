import { Link, useLocation } from "react-router-dom";
import { useProducts } from "../contexts/ProductsContext";
import { useEffect, useState } from "react";

export default function CartIcon() {
  const { cart } = useProducts();
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Animate visibility when cart gets its first item
  useEffect(() => {
    if (totalQuantity > 0 && location.pathname !== "/cart") {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [totalQuantity, location.pathname]);

  if (cart.length === 0 || location.pathname === "/cart") return null;

  return (
    <Link
      to="/cart"
      aria-label={`Cart with ${totalQuantity} items`}
      className={`fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-center z-50 transition-all duration-500 ease-in-out hover:scale-110
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13L17 13M7 13H5.4M17 13l1.5 6M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z"
        />
      </svg>
      {totalQuantity > 0 && (
        <span className="ml-2.5 text-base font-bold bg-white text-blue-600 px-2.5 py-0.5 rounded-full min-w-[1.75rem] text-center">
          {totalQuantity}
        </span>
      )}
    </Link>
  );
}
