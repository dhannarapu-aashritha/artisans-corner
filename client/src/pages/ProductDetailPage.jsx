import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Plus, Minus, CheckCircle, PackageOpen } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Custom review states
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitLoading, setReviewSubmitLoading] = useState(false);

  const addToCartHandler = () => {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const itemExists = cartItems.find(x => x.product === product._id);
    
    if (itemExists) {
      const updatedCart = cartItems.map(x => x.product === itemExists.product ? { ...itemExists, qty } : x);
      localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    } else {
      cartItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        qty
      });
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
    window.dispatchEvent(new Event("storage"));
    navigate('/cart');
  };

  const submitReviewHandler = async (e) => {
    e.preventDefault();
    setReviewSubmitLoading(true);
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post(`http://localhost:5000/api/products/${product._id}/reviews`, {
        rating,
        comment
      }, config);
      alert('Review submitted!');
      setComment('');
      setRating(5);
      // Fetch fresh data
      const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(data);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setReviewSubmitLoading(false);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center gap-4">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-4 border-stone-200" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-600 animate-spin" />
        </div>
        <p className="text-stone-500 text-sm font-medium">Loading artisan product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
        <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mb-4">
          <AlertCircle className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Error Loading Product</h2>
        <p className="text-stone-600 mb-6">{error}</p>
        <Link to="/products" className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 px-6 rounded-xl transition">
          Return to Gallery
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
        <div className="w-16 h-16 bg-stone-50 text-stone-400 rounded-full flex items-center justify-center mb-4">
          <PackageOpen className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 mb-2">Product Not Found</h2>
        <p className="text-stone-600 mb-6">The item you're looking for may have been archived by the artisan.</p>
        <Link to="/products" className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 px-6 rounded-xl transition">
          Return to Gallery
        </Link>
      </div>
    );
  }

  // Calculate average rating
  const avgRating = product.reviews && product.reviews.length > 0
    ? (product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/products" className="inline-flex items-center text-stone-500 hover:text-amber-600 transition-colors font-medium mb-8 group">
          <ArrowLeft className="h-5 w-5 mr-1.5 group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </Link>

        {/* Main Panel */}
        <div className="bg-white rounded-3xl shadow-md border border-stone-200/50 overflow-hidden mb-12">
          <div className="flex flex-col lg:flex-row">
            {/* Image Section */}
            <div className="lg:w-1/2 p-6 sm:p-8 flex items-center justify-center bg-stone-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full max-h-[500px] overflow-hidden rounded-2xl shadow-sm border border-stone-200/50"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>

            {/* Info Section */}
            <div className="lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
              <div className="mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider">
                  {product.category}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight mb-3">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < Math.round(avgRating) ? 'fill-current' : 'text-stone-200'}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-stone-600">
                  {avgRating} ({product.reviews?.length || 0} reviews)
                </span>
                <span className="text-stone-300">|</span>
                <span className="text-sm text-stone-500 font-medium">
                  Artisan: <span className="text-stone-800 font-bold">{product.vendor?.storeName || 'Artisan Partner'}</span>
                </span>
              </div>

              <div className="text-3xl font-extrabold text-[#ff5c26] mb-6">
                ${product.price.toFixed(2)}
              </div>

              <p className="text-stone-600 leading-relaxed mb-8 text-base">
                {product.description}
              </p>

              <hr className="border-stone-100 mb-8" />

              {/* Status and Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
                <div>
                  <span className="block text-xs font-semibold text-stone-400 uppercase mb-1">Availability</span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                    product.stock > 0 ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700 border border-rose-100'
                  }`}>
                    {product.stock > 0 ? `${product.stock} items in stock` : 'Sold Out'}
                  </span>
                </div>

                {product.stock > 0 && (
                  <div>
                    <span className="block text-xs font-semibold text-stone-400 uppercase mb-2">Quantity</span>
                    <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden bg-stone-50">
                      <button
                        type="button"
                        onClick={() => setQty(prev => Math.max(1, prev - 1))}
                        disabled={qty <= 1}
                        className="px-3.5 py-2.5 hover:bg-stone-100 text-stone-600 disabled:opacity-40 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-4 font-bold text-stone-800 text-base w-12 text-center select-none">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(prev => Math.min(product.stock, prev + 1))}
                        disabled={qty >= product.stock}
                        className="px-3.5 py-2.5 hover:bg-stone-100 text-stone-600 disabled:opacity-40 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <motion.button
                whileHover={product.stock > 0 ? { scale: 1.01 } : {}}
                whileTap={product.stock > 0 ? { scale: 0.99 } : {}}
                onClick={addToCartHandler}
                disabled={product.stock === 0}
                className={`w-full flex justify-center items-center py-4 px-8 rounded-2xl text-lg font-bold transition shadow-md ${
                  product.stock > 0
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white hover:shadow-lg'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none'
                }`}
              >
                <ShoppingCart className="mr-2.5 h-5 w-5" />
                Add to Cart
              </motion.button>
            </div>
          </div>
        </div>

        {/* Review Section */}
        <div className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-8 tracking-tight">Customer Reviews</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-6">
              {product.reviews && product.reviews.length === 0 ? (
                <div className="text-center p-12 bg-white rounded-2xl border border-stone-200/50 text-stone-400">
                  <CheckCircle className="h-10 w-10 text-stone-300 mx-auto mb-3" />
                  <p className="font-semibold">No reviews yet</p>
                  <p className="text-sm mt-1">Be the first to share your thoughts on this handcrafted creation!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {product.reviews && product.reviews.map((review) => (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={review._id}
                      className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200/50"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-stone-900">{review.name}</span>
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              className={`h-4 w-4 ${idx < review.rating ? 'fill-current' : 'text-stone-200'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-stone-400 mb-3">{review.createdAt?.substring(0, 10)}</p>
                      <p className="text-stone-600 leading-relaxed text-sm">{review.comment}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Write a Review */}
            <div>
              <div className="bg-white p-6 rounded-2xl border border-stone-200/50 shadow-sm sticky top-6">
                <h3 className="text-lg font-bold text-stone-900 mb-4 border-b border-stone-100 pb-3">
                  Write a Review
                </h3>

                {localStorage.getItem('userInfo') ? (
                  <form onSubmit={submitReviewHandler} className="space-y-4">
                    {/* Star Rating Select */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-2">Rating</label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            type="button"
                            key={val}
                            onClick={() => setRating(val)}
                            className="text-amber-400 hover:scale-110 active:scale-95 transition-transform"
                          >
                            <Star className={`h-7 w-7 ${val <= rating ? 'fill-current' : 'text-stone-200'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Comment Area */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-1">Comment</label>
                      <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share details about the quality, finish, and details of this piece..."
                        className="w-full border border-stone-200 p-3 rounded-xl focus:border-amber-600 focus:ring-1 focus:ring-amber-600 outline-none text-sm text-stone-850"
                        rows="4"
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={reviewSubmitLoading}
                      className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2.5 px-4 rounded-xl w-full transition shadow-md disabled:opacity-50"
                    >
                      {reviewSubmitLoading ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </form>
                ) : (
                  <div className="bg-stone-50 border border-stone-200 text-stone-600 p-4 rounded-xl text-center text-sm leading-relaxed">
                    Please{' '}
                    <Link to="/login" className="font-bold text-amber-600 hover:underline">
                      sign in
                    </Link>{' '}
                    to leave a customer review.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetailPage;
