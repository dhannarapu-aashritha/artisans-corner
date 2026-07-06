import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartItems(items);
  }, []);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.product !== id);
    setCartItems(updatedCart);
    localStorage.setItem('cartItems', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  const checkoutHandler = () => {
    navigate('/checkout');
  };

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-stone-900 mb-8 tracking-tight">
          Your Workshop Cart
        </h1>
        
        <AnimatePresence mode="wait">
          {cartItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 bg-white rounded-3xl border border-stone-200/60 p-8 max-w-md mx-auto shadow-sm"
            >
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-stone-50 text-stone-400 mb-6">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Your cart is empty</h3>
              <p className="text-stone-500 text-sm mb-8 leading-relaxed">
                Explore the gallery to discover unique masterpieces created by independent artisans.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm"
              >
                Start Exploring
              </Link>
            </motion.div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Cart List */}
              <div className="w-full lg:w-2/3 space-y-4">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50, height: 0, margin: 0, padding: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      key={item.product}
                      className="flex flex-col sm:flex-row items-center gap-6 bg-white p-5 rounded-2xl shadow-sm border border-stone-200/50 hover:shadow-md transition-shadow relative overflow-hidden"
                    >
                      {/* Product Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-xl shadow-sm border border-stone-100"
                      />
                      
                      {/* Product Info */}
                      <div className="flex-grow text-center sm:text-left space-y-1">
                        <Link
                          to={`/products/${item.product}`}
                          className="text-lg font-bold text-stone-900 hover:text-amber-600 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <div className="text-[#ff5c26] font-extrabold text-sm sm:text-base">
                          ${item.price.toFixed(2)}
                        </div>
                      </div>

                      {/* Controls and Actions */}
                      <div className="flex items-center gap-6 justify-between w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-stone-100">
                        <div className="flex items-center bg-stone-50 border border-stone-200 rounded-xl px-4 py-2 text-sm font-semibold text-stone-700">
                          Qty: {item.qty}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => removeFromCart(item.product)}
                          className="text-stone-400 hover:text-rose-600 p-2.5 rounded-xl hover:bg-rose-50 transition-all"
                        >
                          <Trash2 className="h-5 w-5" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <div className="w-full lg:w-1/3 sticky top-6">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-stone-200/50 space-y-6"
                >
                  <h2 className="text-xl font-bold text-stone-900 border-b border-stone-100 pb-4">
                    Order Summary
                  </h2>
                  
                  <div className="space-y-3.5 text-sm">
                    <div className="flex justify-between text-stone-500 font-medium">
                      <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                      <span className="text-stone-900 font-semibold">${itemsPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-stone-500 font-medium">
                      <span>Shipping estimate</span>
                      <span className="text-stone-950 font-semibold">
                        {itemsPrice > 100 ? (
                          <span className="text-emerald-600 font-bold uppercase text-xs">Free Shipping</span>
                        ) : (
                          '$10.00'
                        )}
                      </span>
                    </div>
                  </div>

                  <hr className="border-stone-100" />
                  
                  <div className="flex justify-between font-bold text-lg text-stone-900">
                    <span>Order Total</span>
                    <span>
                      ${(itemsPrice + (itemsPrice > 100 || itemsPrice === 0 ? 0 : 10)).toFixed(2)}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={checkoutHandler}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold py-4 rounded-2xl shadow-md hover:shadow-lg transition-all text-base mt-2"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-5 w-5" />
                  </motion.button>
                </motion.div>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CartPage;
