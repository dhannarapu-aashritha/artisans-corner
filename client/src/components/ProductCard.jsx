import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-white rounded-2xl shadow-md overflow-hidden border border-stone-100 hover:shadow-xl transition-shadow duration-300 group flex flex-col"
    >
      {/* Image area with overlays */}
      <Link to={`/products/${product._id}`} className="relative block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />

        {/* Glassmorphic category badge – top-left */}
        {product.category && (
          <span className="absolute top-3 left-3 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-sm">
            {product.category}
          </span>
        )}

        {/* Rating badge – top-right */}
        <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-amber-900 rounded-full bg-white/80 backdrop-blur-md border border-white/40 shadow-sm">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          {product.ratings ? Number(product.ratings).toFixed(1) : 'New'}
        </span>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <Link to={`/products/${product._id}`}>
          <h3 className="text-base font-bold text-stone-800 leading-snug line-clamp-2 hover:text-[#ff5c26] transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 text-sm text-stone-400 truncate">
          {product.vendor?.storeName || 'Artisan'}
        </p>

        {/* Spacer pushes price row to the bottom */}
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-xl font-extrabold text-stone-900 tracking-tight">
            ${Number(product.price).toFixed(2)}
          </span>

          <Link
            to={`/products/${product._id}`}
            className="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-xl bg-stone-100 text-stone-600 hover:bg-[#ff5c26] hover:text-white transition-colors duration-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
