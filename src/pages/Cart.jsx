import { useEffect } from "react";
import { Link } from "react-router-dom";
import BackButton from "../components/BackButton";
import { useProducts } from "../contexts/ProductsContext";

export default function Cart() {
  const { user, cart, setCart } = useProducts();

  // Save cart in localStorage per user
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.name}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  function handleIncrease(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecrease(id) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemove(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0)
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <svg className="w-24 h-24 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13L17 13M7 13H5.4M17 13l1.5 6M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
          <Link 
            to="/products" 
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BackButton />
        
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
            <h1 className="text-3xl font-bold text-white">Shopping Cart</h1>
            <p className="text-blue-100 mt-1">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
          </div>

          <div className="divide-y divide-gray-200">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 flex-shrink-0">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-24 h-24 object-contain"
                  />
                </div>
                
                <div className="flex-1 text-center sm:text-left min-w-0">
                  <h2 className="font-semibold text-lg text-gray-900 mb-2">{item.title}</h2>
                  <p className="text-xl font-bold text-gray-900">
                    ${item.price.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    ${(item.price * item.quantity).toFixed(2)} total
                  </p>
                </div>

                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-2 py-2">
                    <button
                      onClick={() => handleDecrease(item.id)}
                      className="w-8 h-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      −
                    </button>
                    <span className="text-lg font-bold text-gray-900 min-w-[2rem] text-center">{item.quantity}</span>
                    <button
                      onClick={() => handleIncrease(item.id)}
                      className="w-8 h-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      +
                    </button>
                  </div>
                  
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Total Section */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-xl font-semibold text-gray-700">Total:</span>
              <span className="text-3xl font-bold text-gray-900">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
