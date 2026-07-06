import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PackageOpen, AlertTriangle, Search, X, SlidersHorizontal,
  Sparkles, Gem, Crown, Heart, Star as StarIcon,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';

const CATEGORY_META = [
  { key: 'All', icon: Sparkles, emoji: '✨' },
  { key: 'Daily Wear Jewellery', icon: Heart, emoji: '✨' },
  { key: 'Party Wear Jewellery', icon: Crown, emoji: '💃' },
  { key: 'Rings', icon: Gem, emoji: '💍' },
  { key: 'Earrings', icon: Sparkles, emoji: '👂' },
  { key: 'Necklaces', icon: Gem, emoji: '📿' },
  { key: 'Bracelets', icon: Heart, emoji: '💫' },
  { key: 'Traditional Jewellery', icon: Crown, emoji: '🌸' },
  { key: 'Gift Collections', icon: Heart, emoji: '🎁' },
  { key: 'Anklets', icon: Sparkles, emoji: '💎' },
  { key: 'Hair Accessories', icon: Crown, emoji: '✨' },
];

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'All';
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Get unique categories from actual product data
  const categories = useMemo(() => {
    const cats = [...new Set(products.map(p => p.category).filter(Boolean))];
    return ['All', ...cats.sort()];
  }, [products]);

  // Filter + search + sort
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result.sort((a, b) => (b.ratings || 0) - (a.ratings || 0));
    if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const getCategoryMeta = (cat) => CATEGORY_META.find(c => c.key === cat) || { key: cat, emoji: '•', icon: Sparkles };
  const activeCount = filteredProducts.length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf6f0] to-white font-sans">
      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#fcf7f2] via-[#faf6f0] to-[#f5ede4]">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#ff5c26]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-amber-200/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-black text-stone-900 tracking-tight"
          >
            Our Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-lg text-stone-500 max-w-xl mx-auto"
          >
            Discover unique, handcrafted jewellery made with passion by talented artisans.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 max-w-lg mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                placeholder="Search jewellery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 bg-white border-2 border-stone-200 rounded-2xl outline-none focus:border-[#ff5c26] focus:ring-1 focus:ring-[#ff5c26]/20 transition-all text-stone-900 font-medium placeholder-stone-400 shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-stone-500" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Category Pills + Sort ── */}
      <div className="sticky top-20 z-30 bg-white/80 backdrop-blur-lg border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Category pills — scrollable */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {categories.map((cat) => {
                const meta = getCategoryMeta(cat);
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      if (cat === 'All') {
                        searchParams.delete('category');
                      } else {
                        searchParams.set('category', cat);
                      }
                      setSearchParams(searchParams);
                    }}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                      isActive
                        ? 'bg-[#ff5c26] text-white border-[#ff5c26] shadow-md shadow-orange-200'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    <span className="text-xs">{meta.emoji}</span>
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Sort dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-stone-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm font-medium text-stone-600 bg-white border border-stone-200 rounded-xl px-3 py-2 outline-none focus:border-[#ff5c26] transition-colors cursor-pointer"
              >
                <option value="default">Sort by: Default</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name: A → Z</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Results count */}
        {!loading && !error && (
          <p className="text-sm text-stone-400 font-medium mb-6">
            Showing <span className="text-stone-700 font-bold">{activeCount}</span>{' '}
            {activeCount === 1 ? 'product' : 'products'}
            {selectedCategory !== 'All' && (
              <> in <span className="text-[#ff5c26] font-bold">{selectedCategory}</span></>
            )}
            {searchQuery && (
              <> matching "<span className="text-stone-700 font-bold">{searchQuery}</span>"</>
            )}
          </p>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-4"
            >
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-stone-200" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#ff5c26] animate-spin" />
              </div>
              <p className="text-stone-400 text-sm font-medium tracking-wide">Loading products…</p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-md mx-auto text-center py-20"
            >
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-red-50 mb-5">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-2">Something went wrong</h3>
              <p className="text-stone-500 text-sm mb-6">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#ff5c26] text-white hover:bg-[#e04d1a] transition-colors duration-200 shadow-sm"
              >
                Try Again
              </button>
            </motion.div>
          ) : filteredProducts.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-28"
            >
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-stone-100 mb-5">
                <PackageOpen className="w-8 h-8 text-stone-400" />
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-1">No products found</h3>
              <p className="text-stone-400 text-sm mb-6">Try changing the category or search term</p>
              <button
                onClick={() => { setSearchParams({}); setSearchQuery(''); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#ff5c26] text-white hover:bg-[#e04d1a] transition-colors"
              >
                <X className="w-4 h-4" />
                Clear Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`grid-${selectedCategory}-${sortBy}`}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05 } },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product._id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProductListPage;
