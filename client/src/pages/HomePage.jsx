import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Heart,
  Store,
  ShieldCheck,
  Sparkles,
  Gem,
  Flame,
  CandlestickChart,
  Users,
  Package,
  SmilePlus,
  Crown,
} from 'lucide-react';

/* ───────────────────────── animation helpers ───────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.12, ease: 'easeOut' },
  }),
};

/* ───────────────────────── floating shapes ──────────────────────────── */

const FloatingShape = ({ className, size, delay = 0, duration = 6, style = {} }) => (
  <motion.div
    className={`absolute rounded-full pointer-events-none ${className}`}
    style={{ width: size, height: size, ...style }}
    animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
    transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
  />
);

/* ───────────────────────── stat pill ─────────────────────────────────── */

const StatPill = ({ icon: Icon, value, label, index }) => (
  <motion.div
    className="flex items-center gap-3 bg-white/70 backdrop-blur-md rounded-2xl px-6 py-4 shadow-sm border border-orange-100/50"
    variants={fadeUp}
    custom={index}
  >
    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#ff5c26]/10">
      <Icon className="w-5 h-5 text-[#ff5c26]" />
    </div>
    <div>
      <p className="text-xl font-bold text-[#111315]">{value}</p>
      <p className="text-sm text-stone-500">{label}</p>
    </div>
  </motion.div>
);

/* ───────────────────────── data ─────────────────────────────────────── */

const categories = [
  {
    name: 'Rings',
    count: '5 items available',
    icon: Gem,
    gradient: 'from-amber-500 to-orange-600',
    path: '/products?category=Rings',
  },
  {
    name: 'Earrings',
    count: '9 items available',
    icon: Sparkles,
    gradient: 'from-rose-500 to-pink-600',
    path: '/products?category=Earrings',
  },
  {
    name: 'Necklaces',
    count: '7 items available',
    icon: Crown,
    gradient: 'from-yellow-400 to-amber-500',
    path: '/products?category=Necklaces',
  },
  {
    name: 'Bracelets',
    count: '7 items available',
    icon: Heart,
    gradient: 'from-violet-500 to-purple-600',
    path: '/products?category=Bracelets',
  },
];

const features = [
  {
    icon: Heart,
    title: 'Handmade With Love',
    description:
      'Every product on our marketplace is crafted by skilled artisans who pour their heart and soul into each piece, ensuring authenticity and quality.',
  },
  {
    icon: Store,
    title: 'Support Local Artisans',
    description:
      'Your purchase directly supports independent makers and small businesses, helping preserve traditional craftsmanship for future generations.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Shopping',
    description:
      'Shop with confidence knowing your transactions are protected with industry-leading security, and every order is backed by our buyer guarantee.',
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━  HOMEPAGE  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      {/* ─────────────────── HERO SECTION ─────────────────── */}
      <section
        className="relative min-h-[92vh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#fcf7f2' }}
      >
        {/* decorative floating shapes */}
        <FloatingShape
          className="bg-[#ff5c26]/10"
          size={220}
          delay={0}
          duration={7}
          style={{ top: '8%', left: '5%' }}
        />
        <FloatingShape
          className="bg-amber-300/15"
          size={140}
          delay={1}
          duration={5}
          style={{ top: '18%', right: '8%' }}
        />
        <FloatingShape
          className="bg-[#ff5c26]/8 border-2 border-[#ff5c26]/15"
          size={90}
          delay={2}
          duration={6}
          style={{ bottom: '22%', left: '12%' }}
        />
        <FloatingShape
          className="bg-pink-300/10"
          size={170}
          delay={0.5}
          duration={8}
          style={{ bottom: '10%', right: '6%' }}
        />
        <FloatingShape
          className="bg-amber-200/20 border border-amber-300/20"
          size={60}
          delay={1.5}
          duration={4.5}
          style={{ top: '40%', left: '30%' }}
        />
        <FloatingShape
          className="bg-[#ff5c26]/6"
          size={50}
          delay={3}
          duration={5.5}
          style={{ top: '55%', right: '22%' }}
        />

        {/* content */}
        <motion.div
          className="relative z-10 max-w-4xl mx-auto text-center"
          initial="hidden"
          animate="visible"
          viewport={{ once: true }}
        >
          {/* badge */}
          <motion.div variants={fadeUp} custom={0} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ff5c26]/10 text-[#ff5c26] text-sm font-semibold tracking-wide">
              <Sparkles className="w-4 h-4" />
              The Artisan Marketplace
            </span>
          </motion.div>

          {/* headline */}
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#111315] leading-[1.08] tracking-tight mb-6"
          >
            Discover Handcrafted{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-[#ff5c26]">Masterpieces</span>
              <motion.span
                className="absolute bottom-1 left-0 w-full h-3 bg-[#ff5c26]/15 rounded-full -z-0"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
                style={{ originX: 0 }}
              />
            </span>
          </motion.h1>

          {/* subtitle */}
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-lg sm:text-xl text-stone-500 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Support local artisans and bring unique, handmade goods into your life.
            Every purchase tells a story and sustains a craft tradition.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/products">
              <motion.span
                whileHover={{ scale: 1.04, boxShadow: '0 12px 35px rgba(255,92,38,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#ff5c26] hover:bg-[#e04d1c] text-white font-bold py-3.5 px-9 rounded-full transition-colors shadow-lg shadow-[#ff5c26]/20 text-lg"
              >
                Shop Now
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </Link>
            <Link to="/register">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-[#ff5c26] font-bold py-3.5 px-9 rounded-full transition-colors shadow border-2 border-[#ff5c26]/25 text-lg"
              >
                Become a Vendor
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>

        {/* stats row */}
        <motion.div
          className="relative z-10 mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto w-full"
          initial="hidden"
          animate="visible"
          viewport={{ once: true }}
        >
          <StatPill icon={Users} value="500+" label="Artisans" index={4} />
          <StatPill icon={Package} value="10K+" label="Products" index={5} />
          <StatPill icon={SmilePlus} value="50K+" label="Happy Customers" index={6} />
        </motion.div>
      </section>

      {/* ─────────────────── CATEGORIES SECTION ─────────────────── */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-block text-[#ff5c26] font-semibold text-sm tracking-widest uppercase mb-3"
            >
              Explore
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-4xl sm:text-5xl font-extrabold text-[#111315] mb-4"
            >
              Browse by Category
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-stone-500 text-lg max-w-xl mx-auto"
            >
              Find the perfect handcrafted treasure from our curated collections.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {categories.map((cat, i) => (
              <motion.div key={cat.name} variants={scaleIn} custom={i}>
                <Link to={cat.path}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -8 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${cat.gradient} p-8 h-56 flex flex-col justify-between text-white shadow-lg cursor-pointer group`}
                  >
                    {/* decorative circle */}
                    <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10 group-hover:scale-125 transition-transform duration-500" />
                    <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-500" />

                    <cat.icon className="w-10 h-10 drop-shadow-md" />

                    <div>
                      <h3 className="text-xl font-bold mb-1">{cat.name}</h3>
                      <p className="text-white/80 text-sm font-medium">{cat.count}</p>
                    </div>

                    <ArrowRight className="absolute bottom-6 right-6 w-5 h-5 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── FEATURES SECTION ─────────────────── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-block text-[#ff5c26] font-semibold text-sm tracking-widest uppercase mb-3"
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-4xl sm:text-5xl font-extrabold text-[#111315] mb-4"
            >
              Crafted for You
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-stone-500 text-lg max-w-xl mx-auto"
            >
              We connect passionate makers with people who appreciate quality and craftsmanship.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 hover:shadow-xl hover:border-[#ff5c26]/20 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#ff5c26]/10 flex items-center justify-center mb-6 group-hover:bg-[#ff5c26] transition-colors duration-300">
                  <feat.icon className="w-7 h-7 text-[#ff5c26] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-[#111315] mb-3">{feat.title}</h3>
                <p className="text-stone-500 leading-relaxed">{feat.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── CTA BANNER ─────────────────── */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{ backgroundColor: '#1a1d21' }}
      >
        {/* decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#ff5c26]/8 blur-3xl pointer-events-none" />

        <motion.div
          className="relative z-10 max-w-3xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight"
          >
            Ready to Start Your{' '}
            <span className="text-[#ff5c26]">Artisan Journey</span>?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="text-stone-400 text-lg mb-10 max-w-xl mx-auto"
          >
            Whether you're a maker or a lover of handmade goods, there's a place for you here.
          </motion.p>
          <motion.div
            variants={fadeUp}
            custom={2}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/products">
              <motion.span
                whileHover={{ scale: 1.04, boxShadow: '0 12px 35px rgba(255,92,38,0.35)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#ff5c26] hover:bg-[#e04d1c] text-white font-bold py-3.5 px-9 rounded-full transition-colors shadow-lg shadow-[#ff5c26]/25 text-lg"
              >
                Start Shopping
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </Link>
            <Link to="/register">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-white/40 text-white font-bold py-3.5 px-9 rounded-full transition-colors text-lg"
              >
                Register as Vendor
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
