import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-xl hover:shadow-stone-200/50 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-stone-100 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-stone-800 group-hover:text-emerald-700 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>
        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-xl font-bold text-stone-800">₹{product.unitPrice}</span>
            <span className="text-xs text-stone-400 ml-1">/ {product.unit}</span>
          </div>
          <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full group-hover:bg-emerald-100 transition-colors">
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
