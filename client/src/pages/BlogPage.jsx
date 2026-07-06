import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: "The Art of Pottery: Throwing Clay on the Wheel",
    excerpt: "Discover the meditative process of shaping raw stoneware clay on the potter's wheel, and the glazes that bring them to life.",
    image: "https://images.unsplash.com/photo-1565192647048-f997ded879f9?q=80&w=600&auto=format&fit=crop",
    category: "Pottery",
    author: "Elena Rostov",
    date: "June 12, 2026"
  },
  {
    id: 2,
    title: "Conditioning Leather: Secrets to Longevity",
    excerpt: "Genuine leather is a living material. Learn how to condition, clean, and protect full-grain cowhide so it lasts a lifetime.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop",
    category: "Leathercraft",
    author: "Marcus Vance",
    date: "June 08, 2026"
  },
  {
    id: 3,
    title: "Designing Aromas: The Science of Soy Wax Candles",
    excerpt: "A look into how natural essential oils blend with organic soy wax to create aromatherapy candles that burn cleanly and soothe the senses.",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop",
    category: "Candlemaking",
    author: "Sophia Croft",
    date: "May 29, 2026"
  },
  {
    id: 4,
    title: "Woodcarving Basics: Choosing the Right Timber",
    excerpt: "From cedar to black walnut, understanding grain directions and moisture content is crucial before taking a chisel to wood.",
    image: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=80&w=600&auto=format&fit=crop",
    category: "Woodworking",
    author: "Silas Thorne",
    date: "May 15, 2026"
  }
];

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-stone-50/50 font-sans py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider border border-amber-200">
            <BookOpen className="h-3.5 w-3.5" /> Creative Log
          </span>
          <h1 className="text-4xl font-extrabold text-stone-900 tracking-tight">The Artisan's Journal</h1>
          <p className="text-stone-500 text-base max-w-xl mx-auto">
            Insights, tutorials, and behind-the-scenes stories directly from the studios of our master creators.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200/50 shadow-sm flex flex-col group hover:shadow-md transition-shadow"
            >
              {/* Image Area */}
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm border border-stone-200/40 text-stone-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {post.category}
                </span>
              </div>

              {/* Text content */}
              <div className="p-6 sm:p-8 flex flex-col flex-1 space-y-4">
                <div className="flex items-center gap-4 text-xs text-stone-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5" /> {post.author}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-stone-900 group-hover:text-amber-600 transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-stone-500 text-sm leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <button className="inline-flex items-center gap-1 text-sm font-bold text-amber-600 group-hover:text-amber-500 transition-colors group/btn">
                    Read Article
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </div>
  );
};

export default BlogPage;
