import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#fcf7f2] text-stone-700 border-t border-stone-200/60 font-sans">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: My Account & Newsletter */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">My Account</h3>
            <p className="text-sm text-stone-500 leading-relaxed max-w-xs">
              Artisan's Corner is a curated marketplace of hand-made crafts, unique artworks, and beautiful local creations.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 max-w-sm pt-2">
              <input
                type="email"
                placeholder="Your email address..."
                className="w-full px-4 py-2.5 text-sm bg-white border border-stone-200 rounded-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors shadow-sm"
              />
              <button className="px-5 py-2.5 text-sm font-bold text-white bg-[#ff5c26] hover:bg-[#e04b18] transition-colors rounded-lg shadow-md hover:shadow-lg focus:outline-none whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>

          {/* Column 2: Contact Info & Socials */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">Contact Us</h3>
            <ul className="space-y-3.5 text-sm text-stone-500">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-stone-400 shrink-0 mt-0.5" />
                <span>2/45 Tower Street, New York, USA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-5 w-5 text-stone-400 shrink-0" />
                <span>0012 678 8899</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-5 w-5 text-stone-400 shrink-0" />
                <a href="mailto:contact@artisanscorner.com" className="hover:text-[#ff5c26] transition-colors">
                  contact@artisanscorner.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-5 w-5 text-stone-400 shrink-0" />
                <a href="https://www.artisanscorner.com" target="_blank" rel="noreferrer" className="hover:text-[#ff5c26] transition-colors">
                  www.artisanscorner.com
                </a>
              </li>
            </ul>
            {/* Social Icons */}
            <div className="flex items-center gap-3.5 pt-2">
              <a href="#" className="h-8 w-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all shadow-sm">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-white hover:bg-sky-400 hover:border-sky-400 transition-all shadow-sm">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-white hover:bg-red-500 hover:border-red-500 transition-all shadow-sm">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.4 7.63 11.16-.1-.95-.2-2.4.04-3.43.22-.93 1.4-5.93 1.4-5.93s-.36-.72-.36-1.77c0-1.66.96-2.9 2.18-2.9 1.03 0 1.52.77 1.52 1.7 0 1.03-.66 2.58-1 4.02-.28 1.2.6 2.18 1.78 2.18 2.14 0 3.78-2.25 3.78-5.5 0-2.88-2.07-4.9-5.03-4.9-3.43 0-5.45 2.57-5.45 5.23 0 1.04.4 2.15.9 2.75.1.12.1.22.08.33-.1.38-.3.1.33.1.28.1.33.22.1.28.1-.13-.3-.85-.3-1.95 0-3.18 2.3-5.62 5.8-5.62 3.15 0 5.53 2.25 5.53 5.18 0 3.13-1.97 5.65-4.7 5.65-1.07 0-2.07-.56-2.42-1.22l-.66 2.52c-.24.92-.88 2.08-1.3 2.76 1.13.33 2.33.52 3.58.52 6.63 0 12-5.37 12-12S18.63 0 12 0z" />
                </svg>
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-white hover:bg-pink-600 hover:border-pink-600 transition-all shadow-sm">
                <svg className="h-4 w-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="h-8 w-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 hover:text-white hover:bg-blue-700 hover:border-blue-700 transition-all shadow-sm">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9H7.12v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zm15.11 13.02h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7h-3.56V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 3: Information Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">Information</h3>
            <ul className="space-y-3 text-sm text-stone-500">
              <li>
                <Link to="/products" className="hover:text-[#ff5c26] transition-colors">New Products</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#ff5c26] transition-colors">Top Sellers</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#ff5c26] transition-colors">Our Blog</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#ff5c26] transition-colors">About Our Shop</Link>
              </li>
              <li>
                <Link to="/secure-shopping" className="hover:text-[#ff5c26] transition-colors">Secure Shopping</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Instagram Feed Grid */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-stone-900 tracking-tight">Instagram</h3>
            <div className="grid grid-cols-3 gap-2 max-w-[240px]">
              {[
                'from-amber-200 to-orange-400',
                'from-teal-200 to-emerald-400',
                'from-rose-200 to-red-400',
                'from-purple-200 to-indigo-400',
                'from-blue-200 to-sky-400',
                'from-yellow-200 to-amber-500'
              ].map((gradient, index) => (
                <div
                  key={index}
                  className={`aspect-square rounded-lg bg-gradient-to-br ${gradient} opacity-80 hover:opacity-100 cursor-pointer shadow-sm transition-all duration-300 hover:scale-105 transform`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-stone-200/60 bg-[#faf2ec] py-6 text-center text-xs text-stone-400 font-medium">
        <p>&copy; {new Date().getFullYear()} powered by <span className="text-[#ff5c26] font-semibold hover:underline cursor-pointer">Artisan's Corner</span></p>
      </div>
    </footer>
  );
};

export default Footer;
