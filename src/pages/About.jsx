import { Award, Users, Leaf, Target, Heart, ShieldCheck } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Eco-friendly farming practices that protect the environment for future generations.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality First',
    description: 'Rigorous testing at every stage ensures only the finest products reach you.',
  },
  {
    icon: Heart,
    title: 'Community',
    description: 'Supporting local farmers and empowering rural communities across India.',
  },
  {
    icon: Target,
    title: 'Transparency',
    description: 'Full traceability from farm to table — you always know where your food comes from.',
  },
];

const stats = [
  { value: '7+', label: 'Years of Experience' },
  { value: '40+', label: 'Local Farms' },
  { value: '10K+', label: 'Happy Customers' },
  { value: '8', label: 'Premium Products' },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-stone-50 via-emerald-50/20 to-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-3">
              Our Story
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight mb-6">
              Bringing Farm-Fresh Goodness{' '}
              <span className="text-emerald-600">Since 2010</span>
            </h1>
            <p className="text-lg text-stone-500 leading-relaxed">
              It grown into a trusted name in premium dairy — without
              ever compromising on quality or tradition.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&h=500&fit=crop"
                  alt="Our dairy farm"
                  className="w-full h-80 md:h-[420px] object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-emerald-600 text-white rounded-2xl p-5 shadow-lg hidden md:block">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8" />
                  <div>
                    <p className="font-bold text-lg">FSSAI Certified</p>
                    <p className="text-emerald-100 text-sm">Premium Quality</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-stone-800">
                A Legacy of Purity & Trust
              </h2>
              <p className="text-stone-500 leading-relaxed">
                Semprio Organics was founded with a simple belief: everyone
                deserves access to pure, unadulterated dairy products. Our
                journey began with a handful of cows and a passion for quality.
              
              </p>
              <p className="text-stone-500 leading-relaxed">
                We share our
                commitment to organic, ethical dairy farming. Every product is
                crafted with care — from our hand-churned ghee to our farm-fresh
                milk — ensuring that the goodness of nature reaches your home
                just the way it was intended.
              </p>
              <p className="text-stone-500 leading-relaxed">
                We don't take shortcuts. No preservatives, no artificial
                additives — just honest, wholesome dairy that your family can
                trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-emerald-700 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-emerald-200 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-stone-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wider mb-2">
              What Drives Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-7 border border-stone-100 hover:shadow-lg hover:shadow-stone-200/40 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-stone-800 mb-2">{v.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-stone-800">
                Meet Our Dedicated Team
              </h2>
              <p className="text-stone-500 leading-relaxed">
                Behind every glass of milk and every spoonful of ghee is a team
                of passionate individuals — 
                  our quality experts running rigorous tests, to
                our delivery team ensuring freshness at your doorstep.
              </p>
              <p className="text-stone-500 leading-relaxed">
                Together, we are committed to delivering not just products, but a
                promise of purity, health, and happiness to every home we serve.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-3">
                  {['bg-emerald-500', 'bg-amber-500', 'bg-blue-500', 'bg-rose-500'].map(
                    (color, i) => (
                      <div
                        key={i}
                        className={`w-10 h-10 rounded-full ${color} border-2 border-white flex items-center justify-center`}
                      >
                        <Users className="w-4 h-4 text-white" />
                      </div>
                    )
                  )}
                </div>
                <p className="text-sm text-stone-500">
                  <span className="font-semibold text-stone-700">100+</span> team
                  members across farming, production & delivery
                </p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&h=500&fit=crop"
                alt="Dairy farm team"
                className="w-full h-80 md:h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
