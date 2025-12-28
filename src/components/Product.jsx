import { memo } from "react";
import { Link } from "react-router-dom";

function Product({ product, cartItem, setCart }) {
  const quantity = cartItem?.quantity || 0;

  function handleAdd() {
    setCart((prev) => [...prev, { ...product, quantity: 1 }]);
  }

  function handleIncrease() {
    setCart((prev) =>
      prev.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecrease() {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden border border-gray-100 group">
      {/* Product link */}
      <Link to={`/products/${product.id}`} className="flex-1 flex flex-col">
        {/* Image Container */}
        <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-6 flex items-center justify-center min-h-[240px] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.title}
            className="h-48 w-full object-contain group-hover:scale-110 transition-transform duration-300"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isDiscount && (
              <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                SALE
              </span>
            )}
            {product.isNew && (
              <span className="bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                NEW
              </span>
            )}
            {product.isLimited && (
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                LIMITED
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="p-5 text-center flex-1 flex flex-col">
          <h2 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">{product.title}</h2>
          <p className="text-2xl font-bold text-gray-900 mb-4">${product.price}</p>
        </div>
      </Link>

      {/* Add to Cart / Quantity controls */}
      <div className="px-5 pb-5">
        {quantity === 0 ? (
          <button
            onClick={handleAdd}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center justify-center gap-4 bg-gray-50 rounded-xl py-2.5 px-4">
            <button
              onClick={handleDecrease}
              className="w-10 h-10 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200"
            >
              −
            </button>
            <span className="text-lg font-bold text-gray-900 min-w-[2rem] text-center">{quantity}</span>
            <button
              onClick={handleIncrease}
              className="w-10 h-10 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default memo(Product);
