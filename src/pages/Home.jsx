import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Leaf, Heart, Star, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import heroImage from "../assets/heropage.jpeg";
const features = [
  {
    icon: Leaf,
    title: 'Farm Fresh',
    description: 'Sourced directly from organic farms with grass-fed cows.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assured',
    description: 'FSSAI certified with strict quality control at every step.',
  },
  {
    icon: Truck,
    title: 'Daily Delivery',
    description: 'Fresh products delivered to your doorstep every morning.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Traditional recipes preserving authentic taste and nutrition.',
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Home Chef',
    text: 'SemprioOrganics paneer is unbelievably soft and fresh. It has completely transformed my cooking!',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'Fitness Enthusiast',
    text: 'The quality of their milk is unmatched. You can truly taste the difference of organic dairy.',
    rating: 5,
  },
  {
    name: 'Anita Verma',
    role: 'Mother of Two',
    text: 'I trust SemprioOrganic for my family\'s health. Their ghee and curd are staples in our kitchen.',
    rating: 5,
  },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stone-50 via-emerald-50/30 to-stone-50 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #166534 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/60 text-emerald-700 text-sm font-medium px-4 py-1.5 rounded-full">
                <Leaf className="w-3.5 h-3.5" />
                100% Organic & Farm Fresh
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-stone-900 leading-tight tracking-tight">
                Always pure,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-700">
                  Always fresh
                </span>
              </h1>
              <p className="text-lg text-stone-500 leading-relaxed max-w-lg">
                It implies a reliable staple that is always fresh in your fridge. Experience the richness of
                naturally produced dairy. No preservatives, no shortcuts, just
                pure wholesome goodness.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:shadow-emerald-600/30"
                >
                  Explore Products
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-white border border-stone-200 text-stone-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-stone-50 hover:border-stone-300 transition-all duration-200"
                >
                  Our Story
                </Link>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-stone-300/30 aspect-square">
                <img
                  src={heroImage}
                  alt="Fresh dairy products"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 border border-stone-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-800">4.9 Rating</p>
                    <p className="text-xs text-stone-400">10k+ Happy Customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-2">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
              The SemprioOrganics Promise
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-2xl border border-stone-100 hover:border-emerald-100 hover:bg-emerald-50/30 transition-all duration-300 group"
              >
                <div className="w-14 h-14 mx-auto mb-5 bg-emerald-50 rounded-2xl flex items-center justify-center group-hover:bg-emerald-100 group-hover:scale-110 transition-all duration-300">
                  <f.icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-stone-800 mb-2">{f.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-2">
                Our Bestsellers
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
                Featured Products
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
            >
              View All Products <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-2">
              Testimonials
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-stone-50 rounded-2xl p-7 border border-stone-100 hover:shadow-lg hover:shadow-stone-200/40 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-stone-600 text-sm leading-relaxed mb-5 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-stone-800">{t.name}</p>
                    <p className="text-xs text-stone-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-emerald-700 to-emerald-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Taste the Difference?
          </h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-xl mx-auto">
            Order fresh dairy products today and experience the purity that sets
            us apart.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-white text-emerald-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-emerald-50 transition-colors shadow-lg"
          >
            Shop Now <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
