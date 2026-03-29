import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, Camera, MessageCircle } from 'lucide-react';
import logoImage from '../assets/logo.jpeg';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src={logoImage}
                  alt="Semprio Organics Logo"
                  className="w-full h-full object-cover scale-[1.55]"
                />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Semprio<span className="text-emerald-400">Organics</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-stone-400">
              Delivering farm-fresh dairy products to your doorstep. Pure
              quality, honest goodness — every single day.
            </p>
            <div className="flex gap-3 pt-2">
              {[Globe, Camera, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center hover:bg-emerald-600 transition-colors duration-200"
                >
                  <Icon className="w-4 h-4 text-stone-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Products', path: '/products' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-stone-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Our Products
            </h4>
            <ul className="space-y-2.5">
              {['Milk', 'Ghee', 'Curd', 'Paneer', 'Butter'].map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="text-sm text-stone-400 hover:text-emerald-400 transition-colors"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
                <span className="text-sm text-stone-400">
                  Village Kurali, SAS Nagar, Mohali — 140103
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-sm text-stone-400">+91 77173 58558</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-sm text-stone-400">info@sempriorganics.in</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} Semprio Organics Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-xs text-stone-500">
            FSSAI License No. 12345678901234
          </p>
        </div>
      </div>
    </footer>
  );
}
