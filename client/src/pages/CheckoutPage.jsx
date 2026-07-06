import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Truck, ShoppingBag, ArrowLeft, ShieldCheck, AlertCircle } from 'lucide-react';

const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

const CheckoutForm = ({ cartItems, address, city, postalCode, country }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const placeOrderHandler = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    if (!address || !city || !postalCode || !country) {
      setError('Please fill in all shipping details before paying.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

      const { data: { clientSecret } } = await axios.post('http://localhost:5000/api/orders/create-payment-intent', { itemsPrice: totalPrice }, config);

      let paymentIntentId = `mock_pi_${Date.now()}`;
      let paymentIntentStatus = 'succeeded';

      if (clientSecret.startsWith('mock_secret_intent_')) {
        // Simulate payment delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
      } else {
        const paymentResult = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: {
              name: userInfo.name,
              email: userInfo.email,
              address: { line1: address, city, postal_code: postalCode, country }
            }
          }
        });

        if (paymentResult.error) {
          throw new Error(paymentResult.error.message);
        }

        paymentIntentId = paymentResult.paymentIntent.id;
        paymentIntentStatus = paymentResult.paymentIntent.status;
      }

      if (paymentIntentStatus === 'succeeded') {
        const { data } = await axios.post('http://localhost:5000/api/orders', {
          orderItems: cartItems,
          shippingAddress: { address, city, postalCode, country },
          paymentMethod: 'Stripe',
          taxPrice,
          shippingPrice,
          totalPrice,
        }, config);

        await axios.put(`http://localhost:5000/api/orders/${data._id}/pay`, {
          id: paymentIntentId,
          status: paymentIntentStatus,
          update_time: new Date().toISOString(),
          email_address: userInfo.email,
        }, config);

        localStorage.removeItem('cartItems');
        window.dispatchEvent(new Event("storage"));
        navigate('/order-history');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={placeOrderHandler} className="space-y-6">
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-2 bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl text-sm"
          >
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/50 shadow-sm space-y-6">
        <div className="flex justify-between items-center border-b border-stone-100 pb-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-amber-600" />
            <h3 className="text-lg font-bold text-stone-900">Payment Information</h3>
          </div>
          <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Sandbox Active
          </span>
        </div>

        <div className="bg-amber-50/50 border border-amber-200/60 p-4 rounded-2xl text-xs text-amber-800 space-y-1">
          <p className="font-bold flex items-center gap-1.5">
            💡 Checkout Simulation
          </p>
          <p>
            No real card charges will occur. If you enter mock values or leave the form empty, payment will be simulated successfully to test order placement and commissions.
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-stone-600">Credit Card details</label>
          <div className="p-4 border border-stone-200 rounded-xl bg-stone-50/50 focus-within:border-amber-500 focus-within:ring-1 focus-within:ring-amber-500 transition-colors">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '15px',
                    color: '#1c1917',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    '::placeholder': { color: '#a8a29e' },
                  },
                },
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400">
          <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>Secured simulation. Your credentials are fully encrypted.</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold py-4 rounded-2xl shadow-md hover:shadow-lg transition-all text-base disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing Payment...' : `Pay $${totalPrice.toFixed(2)}`}
      </motion.button>
    </form>
  );
};

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (!userInfo) {
      navigate('/login?redirect=checkout');
      return;
    }

    const items = JSON.parse(localStorage.getItem('cartItems')) || [];
    if (items.length === 0) {
      navigate('/cart');
    }
    setCartItems(items);
  }, [navigate]);

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/cart" className="inline-flex items-center text-stone-500 hover:text-amber-600 transition-colors font-medium mb-8 group">
          <ArrowLeft className="h-5 w-5 mr-1.5 group-hover:-translate-x-1 transition-transform" />
          Back to Cart
        </Link>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Form Side */}
          <div className="w-full lg:w-2/3 space-y-6">
            <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">Checkout</h2>

            {/* Shipping Form */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/50 shadow-sm space-y-6"
            >
              <div className="flex items-center gap-2 border-b border-stone-100 pb-4">
                <Truck className="h-5 w-5 text-amber-600" />
                <h3 className="text-lg font-bold text-stone-900">Shipping Details</h3>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {/* Address */}
                <div className="relative group">
                  <input
                    id="address"
                    type="text"
                    required
                    placeholder=" "
                    className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                  <label
                    htmlFor="address"
                    className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                               peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                               peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                               [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                  >
                    Street Address
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* City */}
                  <div className="relative group">
                    <input
                      id="city"
                      type="text"
                      required
                      placeholder=" "
                      className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                    <label
                      htmlFor="city"
                      className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                                 [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                    >
                      City
                    </label>
                  </div>

                  {/* Postal Code */}
                  <div className="relative group">
                    <input
                      id="postalCode"
                      type="text"
                      required
                      placeholder=" "
                      className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                    />
                    <label
                      htmlFor="postalCode"
                      className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                                 peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                                 [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                    >
                      Postal Code
                    </label>
                  </div>
                </div>

                {/* Country */}
                <div className="relative group">
                  <input
                    id="country"
                    type="text"
                    required
                    placeholder=" "
                    className="peer w-full px-4 py-3 bg-stone-50/50 hover:bg-stone-50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  />
                  <label
                    htmlFor="country"
                    className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                               peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                               peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                               [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                  >
                    Country
                  </label>
                </div>
              </div>
            </motion.div>

            <Elements stripe={stripePromise}>
              <CheckoutForm cartItems={cartItems} address={address} city={city} postalCode={postalCode} country={country} />
            </Elements>
          </div>

          {/* Order Summary Side */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-stone-200/50 space-y-6">
              <div className="flex items-center gap-2 border-b border-stone-100 pb-4">
                <ShoppingBag className="h-5 w-5 text-amber-600" />
                <h2 className="text-lg font-bold text-stone-900">Items Summary</h2>
              </div>
              
              <div className="max-h-[300px] overflow-y-auto space-y-4 pr-1">
                {cartItems.map((item) => (
                  <div key={item.product} className="flex justify-between items-center text-sm">
                    <div className="flex flex-col">
                      <span className="font-semibold text-stone-850 truncate max-w-[180px]">{item.name}</span>
                      <span className="text-xs text-stone-400 mt-0.5">Qty: {item.qty}</span>
                    </div>
                    <span className="font-extrabold text-stone-900">${(item.qty * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-stone-100 pt-4 space-y-3 text-sm">
                <div className="flex justify-between text-stone-500 font-medium">
                  <span>Subtotal</span>
                  <span className="text-stone-900 font-semibold">${itemsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-500 font-medium">
                  <span>Shipping</span>
                  <span className="text-stone-900 font-semibold">
                    {itemsPrice > 100 ? (
                      <span className="text-emerald-600 font-bold uppercase text-xs">Free</span>
                    ) : (
                      '$10.00'
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-stone-500 font-medium">
                  <span>Estimated Tax (15%)</span>
                  <span className="text-stone-900 font-semibold">${(0.15 * itemsPrice).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-stone-900 pt-3 border-t border-stone-100 mt-2">
                  <span>Order Total</span>
                  <span>
                    ${(itemsPrice + (itemsPrice > 100 ? 0 : 10) + Number((0.15 * itemsPrice).toFixed(2))).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
