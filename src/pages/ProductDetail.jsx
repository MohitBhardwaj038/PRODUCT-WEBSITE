import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Minus, Plus, ShoppingCart, Zap, Package, Clock, Leaf, Beaker, UtensilsCrossed, Factory, ChevronLeft } from 'lucide-react';
import products from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const [selectedQty, setSelectedQty] = useState(product?.quantityOptions?.[1] || product?.quantityOptions?.[0]);
  const [count, setCount] = useState(1);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-xl text-stone-500 mb-4">Product not found</p>
        <Link to="/products" className="text-emerald-600 font-medium hover:underline">
          ← Back to Products
        </Link>
      </div>
    );
  }

  const currentPrice = product.priceMap[selectedQty] || product.unitPrice;
  const totalPrice = currentPrice * count;

  const { description, manufacturer } = product;

  const nutrientRows = Object.entries(description.nutrientContent).map(([key, value]) => ({
    label: key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase()),
    value,
  }));

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm text-stone-400">
            <Link to="/" className="hover:text-stone-600 transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/products" className="hover:text-stone-600 transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-stone-700 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-stone-700 mb-6 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Left — Image */}
          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right — Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">
                {product.name}
              </h1>
              <p className="text-stone-500 leading-relaxed">{product.shortDescription}</p>
            </div>

            {/* Price */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-extrabold text-stone-900">₹{totalPrice}</span>
                {count > 1 && (
                  <span className="text-sm text-stone-400">(₹{currentPrice} × {count})</span>
                )}
              </div>
              <p className="text-sm text-emerald-600 font-medium">Inclusive of all taxes</p>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-stone-700 mb-2.5 block">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.quantityOptions.map((qty) => (
                    <button
                      key={qty}
                      onClick={() => setSelectedQty(qty)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200
                        ${selectedQty === qty
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600'
                          : 'border-stone-200 text-stone-600 hover:border-stone-300 hover:bg-stone-50'
                        }`}
                    >
                      {qty} — ₹{product.priceMap[qty]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-stone-700 mb-2.5 block">
                  Quantity
                </label>
                <div className="inline-flex items-center gap-3 bg-white border border-stone-200 rounded-xl px-2 py-1">
                  <button
                    onClick={() => setCount(Math.max(1, count - 1))}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-semibold text-stone-800">{count}</span>
                  <button
                    onClick={() => setCount(count + 1)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-stone-500 hover:bg-stone-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <button className="flex-1 inline-flex items-center justify-center gap-2 bg-white border-2 border-emerald-600 text-emerald-700 font-semibold px-6 py-3.5 rounded-xl hover:bg-emerald-50 transition-colors">
                <ShoppingCart className="w-5 h-5" /> Add to Cart
              </button>
              <button className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20">
                <Zap className="w-5 h-5" /> Buy Now
              </button>
            </div>

            {/* Highlights */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6">
              <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-4">
                Highlights
              </h3>
              <ul className="space-y-2.5">
                {product.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-sm text-stone-600">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-12 space-y-6">
          <h2 className="text-2xl font-bold text-stone-800">Product Details</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Specifications */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2">
                <Package className="w-4 h-4 text-emerald-600" /> Specifications
              </h3>
              <div className="divide-y divide-stone-100">
                {[
                  { label: 'Shelf Life', value: description.shelfLife, icon: Clock },
                  { label: 'Type', value: description.type, icon: UtensilsCrossed },
                  { label: 'Organic', value: description.organic, icon: Leaf },
                  { label: 'Container', value: description.containerType, icon: Package },
                ].map((spec, i) => (
                  <div key={i} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                    <spec.icon className="w-4 h-4 text-stone-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-medium text-stone-400 uppercase tracking-wide">
                        {spec.label}
                      </p>
                      <p className="text-sm text-stone-700 mt-0.5">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nutrient Content */}
            <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4">
              <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2">
                <Beaker className="w-4 h-4 text-emerald-600" /> Nutrient Content
              </h3>
              <div className="divide-y divide-stone-100">
                {nutrientRows.map((row, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
                    <span className="text-sm text-stone-500">{row.label}</span>
                    <span className="text-sm font-medium text-stone-800">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6">
            <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2 mb-3">
              <UtensilsCrossed className="w-4 h-4 text-emerald-600" /> Ingredients
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">{description.ingredients}</p>
          </div>

          {/* Manufacturer */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6">
            <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider flex items-center gap-2 mb-4">
              <Factory className="w-4 h-4 text-emerald-600" /> Manufacturer Information
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Name', value: manufacturer.name },
                { label: 'Address', value: manufacturer.address },
                { label: 'License', value: manufacturer.license },
                { label: 'Contact', value: manufacturer.contact },
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-xs font-medium text-stone-400 uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="text-sm text-stone-700 mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
