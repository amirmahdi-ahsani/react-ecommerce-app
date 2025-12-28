import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader";
import BackButton from "../components/BackButton";
import { useProducts } from "../contexts/ProductsContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { products, isLoading, cart, setCart } = useProducts();

  const product = products.find((p) => p.id === Number(id));
  const cartItem = cart.find((item) => item.id === Number(id));
  const quantity = cartItem ? cartItem.quantity : 0;

  const related = product
    ? products.filter(
        (p) => p.category === product.category && p.id !== product.id
      )
    : [];

  function handleAdd() {
    if (!cartItem) setCart([...cart, { ...product, quantity: 1 }]);
  }

  function handleIncrease() {
    setCart(
      cart.map((item) =>
        item.id === Number(id) ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecrease() {
    setCart(
      cart
        .map((item) =>
          item.id === Number(id)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  if (isLoading) return <Loader />;
  if (!products.length)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-6 max-w-md mx-4">
          <p className="text-gray-700 text-center font-medium">No products available.</p>
        </div>
      </div>
    );
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-6 max-w-md mx-4">
        <p className="text-gray-700 text-center font-medium">Product not found.</p>
      </div>
    </div>
  );

  const { images, title, description, price, reviews } = product;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BackButton />

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-12">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Image Section */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 flex items-center justify-center min-h-[500px]">
              <img
                src={images[0]}
                alt={title}
                className="max-w-full max-h-[500px] object-contain"
              />
            </div>

            {/* Details Section */}
            <div className="flex flex-col justify-center">
              <div className="flex gap-3 mb-4">
                {product.isDiscount && (
                  <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                    ON SALE
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-gradient-to-r from-green-500 to-green-600 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                    NEW ARRIVAL
                  </span>
                )}
                {product.isLimited && (
                  <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-md">
                    LIMITED EDITION
                  </span>
                )}
              </div>
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">{description}</p>
              
              <div className="mb-6">
                <p className="text-4xl font-bold text-gray-900">${price}</p>
              </div>

              {/* Add to Cart Section */}
              {quantity === 0 ? (
                <button
                  onClick={handleAdd}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-lg"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="flex items-center justify-center gap-6 bg-gray-50 rounded-xl py-4 px-6">
                  <button
                    onClick={handleDecrease}
                    className="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    −
                  </button>
                  <span className="text-2xl font-bold text-gray-900 min-w-[3rem] text-center">{quantity}</span>
                  <button
                    onClick={handleIncrease}
                    className="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-200"
                  >
                    +
                  </button>
                </div>
              )}

              {/* Reviews Section */}
              {reviews && reviews.length > 0 && (
                <div className="mt-10 pt-10 border-t border-gray-200">
                  <h2 className="text-2xl font-bold mb-6 text-gray-900">Customer Reviews</h2>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                    {reviews.map((rev, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 rounded-xl p-5 border border-gray-200 hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold text-gray-900">{rev.reviewerName}</span>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-5 h-5 ${i < rev.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 mb-2">{rev.comment}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(rev.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="bg-white rounded-2xl shadow-md p-4 flex flex-col hover:shadow-2xl transition-all duration-300 border border-gray-100 group overflow-hidden"
                >
                  <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 min-h-[200px] mb-4">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="h-40 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold mb-2 text-gray-900 line-clamp-2">{item.title}</h3>
                    <p className="text-xl font-bold text-gray-900 mb-3">${item.price}</p>
                    <div className="flex justify-center gap-2 flex-wrap">
                      {item.isDiscount && (
                        <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          SALE
                        </span>
                      )}
                      {item.isNew && (
                        <span className="bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          NEW
                        </span>
                      )}
                      {item.isLimited && (
                        <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                          LIMITED
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
