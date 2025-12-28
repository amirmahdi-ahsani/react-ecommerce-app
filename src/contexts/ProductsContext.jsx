import { createContext, useContext, useEffect, useState } from "react";

const ProductsContext = createContext();

function ProductsProvider({ children }) {
  const [user, setUserState] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRestoring, setIsRestoring] = useState(true);

  // Restore user & cart from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserState(parsedUser);
      setIsAuthenticated(true);

      const storedCart = localStorage.getItem(`cart_user_${parsedUser.id}`);
      setCart(storedCart ? JSON.parse(storedCart) : []);
    }
    setIsRestoring(false);
  }, []);

  // Save cart per user
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_user_${user.id}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  // Fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        setIsLoading(true);
        const res = await fetch("/data/products.json");
        const data = await res.json();
        setProducts(data.products);
      } catch {
        setError("Failed to load products");
      } finally {
        setIsLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // Fetch users
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("/data/users.json");
        const data = await res.json();
        setUsers(data.users);
      } catch {
        setError("Failed to load users");
      }
    }
    fetchUsers();
  }, []);

  // ✅ Wrap setUser: sync isAuthenticated and restore cart immediately
  const setUser = (newUser) => {
    setUserState(newUser);
    setIsAuthenticated(!!newUser);

    if (newUser) {
      const storedCart = localStorage.getItem(`cart_user_${newUser.id}`);
      setCart(storedCart ? JSON.parse(storedCart) : []);
      localStorage.setItem("currentUser", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  };

  return (
    <ProductsContext.Provider
      value={{
        user,
        setUser,
        cart,
        setCart,
        products,
        users,
        isAuthenticated,
        setIsAuthenticated,
        isLoading,
        error,
        isRestoring,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

function useProducts() {
  const context = useContext(ProductsContext);
  if (!context)
    throw new Error("useProducts must be used within ProductsProvider");
  return context;
}

export { ProductsProvider, useProducts };
