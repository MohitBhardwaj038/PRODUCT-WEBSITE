import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function Products() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-stone-50 via-emerald-50/20 to-stone-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">
            Our Collection
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">
            Dairy Products
          </h1>
          <p className="text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
            Explore our complete range of farm-fresh dairy products — crafted
            with care, delivered with love.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
