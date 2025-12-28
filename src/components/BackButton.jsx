import { Link } from "react-router-dom";

export default function BackButton() {
  return (
    <Link
      to="/products"
      className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl shadow-md hover:shadow-lg border border-gray-200 transition-all duration-200 group"
    >
      <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
      Back to Products
    </Link>
  );
}
