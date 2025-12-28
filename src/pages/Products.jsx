import { useMemo, useState } from "react";
import Loader from "../components/Loader";
import Product from "../components/Product";
import { useProducts } from "../contexts/ProductsContext";

export default function Products() {
  const { cart, setCart, products, isLoading, error } = useProducts();

  // --- Categories for dropdown ---
  const categories = useMemo(() => {
    const cats = [...new Set(products.map((p) => p.category))];
    return ["all", ...cats]; // include "all" option
  }, [products]);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isDiscount, setIsDiscount] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [isLimited, setIsLimited] = useState(false);
  const [sortPrice, setSortPrice] = useState("");

  // --- Lazy loading state ---
  const [visibleCount, setVisibleCount] = useState(12);

  // --- Filter + Sort Products ---
  const filteredProducts = useMemo(() => {
    let result = products
      .filter((p) =>
        selectedCategory === "all" ? true : p.category === selectedCategory
      )
      .filter((p) => (isDiscount ? p.isDiscount : true))
      .filter((p) => (isNew ? p.isNew : true))
      .filter((p) => (isLimited ? p.isLimited : true));

    if (sortPrice === "asc") {
      result = result.sort((a, b) => a.price - b.price);
    } else if (sortPrice === "desc") {
      result = result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, selectedCategory, isDiscount, isNew, isLimited, sortPrice]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  function loadMore() {
    setVisibleCount((prev) => prev + 12);
  }

  if (isLoading) return <Loader />;
  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 max-w-md mx-4">
        <p className="text-red-700 text-center font-medium">Error loading data. Please try again later.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Discover Products
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- Filters --- */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-8 border border-gray-100">
          <div className="flex flex-wrap items-center gap-4 justify-center">
            {/* Category Dropdown */}
            <div className="flex-1 min-w-[200px] max-w-[250px]">
              <select
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-700 font-medium"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Checkboxes */}
            <div className="flex items-center gap-4 flex-wrap">
              <FilterCheckbox
                checked={isDiscount}
                onChange={() => setIsDiscount((prev) => !prev)}
                label="On Sale"
                color="blue"
              />
              <FilterCheckbox
                checked={isNew}
                onChange={() => setIsNew((prev) => !prev)}
                label="New Arrivals"
                color="green"
              />
              <FilterCheckbox
                checked={isLimited}
                onChange={() => setIsLimited((prev) => !prev)}
                label="Limited Edition"
                color="purple"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex-1 min-w-[180px] max-w-[220px]">
              <select
                className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all bg-white text-gray-700 font-medium"
                value={sortPrice}
                onChange={(e) => setSortPrice(e.target.value)}
              >
                <option value="">Sort by Price</option>
                <option value="asc">Price: Low to High</option>
                <option value="desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* --- Products Grid --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {visibleProducts.map((product) => (
            <Product
              key={product.id}
              product={product}
              cartItem={
                cart.find((item) => item.id === product.id) || { quantity: 0 }
              }
              setCart={setCart}
            />
          ))}
        </div>

        {/* --- Load More Button --- */}
        {visibleCount < filteredProducts.length && (
          <div className="flex justify-center mt-8 mb-12">
            <button
              onClick={loadMore}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Load More Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Filter Checkbox Component ---
function FilterCheckbox({ checked, onChange, label, color }) {
  const colors = {
    blue: "bg-blue-600 border-blue-600",
    green: "bg-green-600 border-green-600",
    purple: "bg-purple-600 border-purple-600",
  };

  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
      <span
        className={`w-5 h-5 flex items-center justify-center border-2 rounded-md transition-all ${
          checked ? colors[color] : "bg-white border-gray-300 group-hover:border-gray-400"
        }`}
      >
        {checked && <CheckMark />}
      </span>
      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
        {label}
      </span>
    </label>
  );
}

// --- Checkmark SVG Component ---
function CheckMark() {
  return (
    <svg
      className="w-3 h-3 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
