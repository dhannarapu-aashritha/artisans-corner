import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Package,
  ShoppingBag,
  Heart,
  LogOut,
  ChevronRight,
  Clock,
  CheckCircle2,
  XCircle,
  Star,
  Sparkles,
  ArrowRight,
  MapPin,
  CreditCard,
  Bell,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const StatusBadge = ({ isPaid, isDelivered }) => {
  if (isDelivered) return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
      <CheckCircle2 className="w-3.5 h-3.5" /> Delivered
    </span>
  );
  if (isPaid) return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
      <Clock className="w-3.5 h-3.5" /> Processing
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700">
      <XCircle className="w-3.5 h-3.5" /> Pending Payment
    </span>
  );
};

const CustomerDashboardPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
      return;
    }
    const fetchOrders = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [navigate]);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const totalSpent = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
  const deliveredCount = orders.filter(o => o.isDelivered).length;
  const pendingCount = orders.filter(o => !o.isDelivered).length;

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'bg-violet-100 text-violet-600' },
    { label: 'Delivered', value: deliveredCount, icon: CheckCircle2, color: 'bg-emerald-100 text-emerald-600' },
    { label: 'In Progress', value: pendingCount, icon: Clock, color: 'bg-amber-100 text-amber-600' },
    { label: 'Total Spent', value: `$${totalSpent.toFixed(2)}`, icon: CreditCard, color: 'bg-orange-100 text-orange-600' },
  ];

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'orders', label: 'My Orders' },
    { key: 'profile', label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-orange-50/30 to-amber-50/20 font-sans">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 py-16 px-6">
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-orange-400"
              style={{
                width: `${60 + i * 30}px`,
                height: `${60 + i * 30}px`,
                top: `${Math.random() * 100}%`,
                left: `${(i * 12.5)}%`,
                opacity: 0.3,
              }}
            />
          ))}
        </div>
        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-xl shadow-orange-500/30">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-orange-300 text-sm font-semibold tracking-wider uppercase mb-1">Customer Dashboard</p>
              <h1 className="text-3xl font-black text-white tracking-tight">
                Welcome back, {userInfo?.name?.split(' ')[0] || 'Shopper'}!
              </h1>
              <p className="text-stone-400 text-sm mt-1">{userInfo?.email}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff5c26] hover:bg-[#e04b18] text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40 text-sm"
            >
              <Sparkles className="w-4 h-4" />
              Shop Now
            </Link>
            <button
              onClick={logoutHandler}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all duration-200 border border-white/20 text-sm"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-sm border border-stone-100 mb-10 w-fit">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.key
                  ? 'bg-[#ff5c26] text-white shadow-md shadow-orange-200'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 ${stat.color}`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <p className="text-2xl font-black text-stone-900">{stat.value}</p>
                    <p className="text-sm text-stone-500 mt-1 font-medium">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Quick Actions */}
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1} className="mb-10">
                <h2 className="text-xl font-black text-stone-900 mb-5">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { icon: ShoppingBag, label: 'Browse Products', desc: 'Explore unique artisan crafts', to: '/products', color: 'from-orange-400 to-red-500' },
                    { icon: Package, label: 'My Orders', desc: 'Track your recent orders', to: '#', onClick: () => setActiveTab('orders'), color: 'from-violet-400 to-purple-500' },
                    { icon: Heart, label: 'Wishlist', desc: 'Save items for later', to: '/products', color: 'from-rose-400 to-pink-500' },
                  ].map((action, i) => (
                    <motion.div key={action.label} variants={fadeUp} initial="hidden" animate="visible" custom={i + 2}>
                      {action.to === '#' ? (
                        <button
                          onClick={action.onClick}
                          className="w-full text-left bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                        >
                          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} mb-4 shadow-md group-hover:scale-110 transition-transform duration-200`}>
                            <action.icon className="w-6 h-6 text-white" />
                          </div>
                          <p className="font-bold text-stone-900 mb-1">{action.label}</p>
                          <p className="text-sm text-stone-500">{action.desc}</p>
                          <div className="flex items-center gap-1 mt-3 text-[#ff5c26] text-sm font-semibold">
                            Go <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </button>
                      ) : (
                        <Link
                          to={action.to}
                          className="block bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                        >
                          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} mb-4 shadow-md group-hover:scale-110 transition-transform duration-200`}>
                            <action.icon className="w-6 h-6 text-white" />
                          </div>
                          <p className="font-bold text-stone-900 mb-1">{action.label}</p>
                          <p className="text-sm text-stone-500">{action.desc}</p>
                          <div className="flex items-center gap-1 mt-3 text-[#ff5c26] text-sm font-semibold">
                            Go <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Orders Preview */}
              {orders.length > 0 && (
                <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-black text-stone-900">Recent Orders</h2>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-sm text-[#ff5c26] font-semibold hover:underline flex items-center gap-1"
                    >
                      View all <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {orders.slice(0, 3).map((order) => (
                      <div key={order._id} className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100 flex items-center justify-between gap-4 hover:shadow-md transition-shadow duration-300">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center">
                            <Package className="w-5 h-5 text-stone-500" />
                          </div>
                          <div>
                            <p className="font-semibold text-stone-900 text-sm">Order #{order._id.substring(0, 8).toUpperCase()}</p>
                            <p className="text-xs text-stone-400 mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <StatusBadge isPaid={order.isPaid} isDelivered={order.isDelivered} />
                          <p className="font-black text-stone-900">${order.totalPrice?.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-2xl font-black text-stone-900 mb-6">My Orders</h2>
              {loading ? (
                <div className="flex items-center justify-center py-24">
                  <div className="w-10 h-10 border-4 border-orange-200 border-t-[#ff5c26] rounded-full animate-spin" />
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-stone-100">
                  <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingBag className="w-10 h-10 text-orange-300" />
                  </div>
                  <h3 className="text-xl font-black text-stone-800 mb-2">No orders yet</h3>
                  <p className="text-stone-500 mb-6">Start exploring our handcrafted collection!</p>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 px-7 py-3 bg-[#ff5c26] text-white font-bold rounded-xl hover:bg-[#e04b18] transition-colors shadow-lg shadow-orange-200"
                  >
                    <Sparkles className="w-4 h-4" />
                    Shop Now
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order, i) => (
                    <motion.div
                      key={order._id}
                      variants={fadeUp}
                      initial="hidden"
                      animate="visible"
                      custom={i}
                      className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
                            <Package className="w-6 h-6 text-orange-500" />
                          </div>
                          <div>
                            <p className="font-bold text-stone-900">Order #{order._id.substring(0, 10).toUpperCase()}</p>
                            <p className="text-sm text-stone-400 mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-5">
                          <StatusBadge isPaid={order.isPaid} isDelivered={order.isDelivered} />
                          <div className="text-right">
                            <p className="text-xs text-stone-400 font-medium">Total</p>
                            <p className="text-xl font-black text-stone-900">${order.totalPrice?.toFixed(2)}</p>
                          </div>
                        </div>
                      </div>
                      {order.orderItems && order.orderItems.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-stone-50 flex flex-wrap gap-3">
                          {order.orderItems.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2 bg-stone-50 rounded-xl px-3 py-2">
                              {item.image && (
                                <img src={item.image} alt={item.name} className="w-7 h-7 rounded-lg object-cover" />
                              )}
                              <span className="text-xs font-medium text-stone-600">{item.name}</span>
                              <span className="text-xs text-stone-400">×{item.qty}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-2xl">
              <h2 className="text-2xl font-black text-stone-900 mb-6">My Profile</h2>
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-xl shadow-orange-200">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-stone-900">{userInfo?.name}</h3>
                    <p className="text-stone-500 mt-1">{userInfo?.email}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-600 text-xs font-bold rounded-full uppercase tracking-wide">
                      {userInfo?.role || 'Customer'}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: 'Full Name', value: userInfo?.name, icon: User },
                    { label: 'Email Address', value: userInfo?.email, icon: Bell },
                    { label: 'Account Role', value: userInfo?.role || 'Customer', icon: Star },
                  ].map((field) => (
                    <div key={field.label} className="flex items-center gap-4 p-4 bg-stone-50 rounded-2xl">
                      <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                        <field.icon className="w-5 h-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">{field.label}</p>
                        <p className="text-stone-800 font-semibold mt-0.5">{field.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={logoutHandler}
                  className="mt-8 w-full py-3.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-2xl transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CustomerDashboardPage;
