import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  Settings,
  LogOut,
  DollarSign,
  TrendingUp,
  X,
  Trash2,
  Eye,
  Search,
  ChevronDown,
  Store,
} from 'lucide-react';

/* ─────────── constants ─────────── */
const API = 'http://localhost:5000';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'orders', label: 'Orders', icon: ShoppingBag },
  { key: 'products', label: 'Products', icon: Package },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'settings', label: 'Settings', icon: Settings },
];

const statusColor = (s) => {
  const v = (s || '').toLowerCase();
  if (v === 'delivered') return 'bg-emerald-100 text-emerald-700';
  if (v === 'paid' || v === 'completed') return 'bg-amber-100 text-amber-700';
  return 'bg-rose-100 text-rose-700';
};

const statusLabel = (o) => {
  if (o.isDelivered) return 'Delivered';
  if (o.isPaid) return 'Paid';
  return 'Not Paid';
};

const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

const fmtCurrency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    n || 0,
  );

/* ─────────── component ─────────── */
const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');

  /* ── state ── */
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  /* ── auth guard ── */
  useEffect(() => {
    if (!userInfo || userInfo.role !== 'Admin') {
      navigate('/login');
    }
  }, [navigate, userInfo]);

  /* ── data fetching ── */
  useEffect(() => {
    if (!userInfo?.token) return;

    const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

    const fetchAll = async () => {
      setLoading(true);
      setError(null);
      try {
        const [ordersRes, productsRes, usersRes] = await Promise.allSettled([
          axios.get(`${API}/api/orders/all`, config),
          axios.get(`${API}/api/products`),
          axios.get(`${API}/api/auth/users`, config),
        ]);

        if (ordersRes.status === 'fulfilled') setOrders(ordersRes.value.data);
        if (productsRes.status === 'fulfilled') setProducts(productsRes.value.data);
        if (usersRes.status === 'fulfilled') setUsers(usersRes.value.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load data.');
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── derived stats ── */
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((s, o) => s + (o.totalPrice || 0), 0);
    return {
      totalRevenue,
      platformFee: totalRevenue * 0.05,
      totalOrders: orders.length,
      totalArtisans: users.filter(
        (u) => u.role === 'Vendor' || u.role === 'vendor',
      ).length,
    };
  }, [orders, users]);

  /* ── actions ── */
  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product permanently?')) return;
    setDeletingId(id);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.delete(`${API}/api/products/${id}`, config);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user permanently?')) return;
    setDeletingId(id);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.delete(`${API}/api/auth/users/${id}`, config);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  /* ── filtered data ── */
  const q = searchTerm.toLowerCase();
  const filteredOrders = orders.filter(
    (o) =>
      (o._id || '').toLowerCase().includes(q) ||
      (o.user?.name || '').toLowerCase().includes(q),
  );
  const filteredProducts = products.filter(
    (p) =>
      (p.name || '').toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q),
  );
  const filteredUsers = users.filter(
    (u) =>
      (u.name || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q),
  );

  /* ── tab animation variants ── */
  const tabVariants = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  /* ────────── render helpers ────────── */

  const renderDashboard = () => (
    <motion.div key="dashboard" variants={tabVariants} initial="initial" animate="animate" exit="exit">
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {[
          { label: 'Total Revenue', value: fmtCurrency(stats.totalRevenue), icon: DollarSign, accent: 'bg-emerald-100 text-emerald-600' },
          { label: 'Platform Fee (5%)', value: fmtCurrency(stats.platformFee), icon: TrendingUp, accent: 'bg-violet-100 text-violet-600' },
          { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, accent: 'bg-amber-100 text-amber-600' },
          { label: 'Total Artisans', value: stats.totalArtisans, icon: Store, accent: 'bg-sky-100 text-sky-600' },
        ].map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100 flex items-center gap-4"
          >
            <div className={`p-3 rounded-xl ${c.accent}`}>
              <c.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-stone-400 uppercase tracking-wide">
                {c.label}
              </p>
              <p className="text-2xl font-bold text-stone-800 mt-0.5">{c.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent orders mini-table */}
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-stone-800">Recent Orders</h3>
          <button
            onClick={() => setActiveTab('orders')}
            className="text-sm font-semibold text-[#ff5c26] hover:underline"
          >
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 text-left">Order ID</th>
                <th className="px-6 py-3 text-left">Customer</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-right">Total</th>
                <th className="px-6 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {orders.slice(0, 5).map((o) => (
                <tr
                  key={o._id}
                  onClick={() => { setSelectedOrder(o); setActiveTab('orders'); }}
                  className="hover:bg-stone-50/60 cursor-pointer transition"
                >
                  <td className="px-6 py-3 font-mono text-xs text-stone-600">
                    #{(o._id || '').slice(-8).toUpperCase()}
                  </td>
                  <td className="px-6 py-3 text-stone-700">{o.user?.name || '—'}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor(statusLabel(o))}`}>
                      {statusLabel(o)}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right font-semibold text-stone-800">
                    {fmtCurrency(o.totalPrice)}
                  </td>
                  <td className="px-6 py-3 text-stone-500">{fmtDate(o.createdAt)}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-stone-400">
                    No orders yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );

  const renderOrders = () => (
    <motion.div key="orders" variants={tabVariants} initial="initial" animate="animate" exit="exit">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between gap-4 flex-wrap">
          <h3 className="text-lg font-bold text-stone-800">All Orders</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search orders…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-lg bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5c26]/30 focus:border-[#ff5c26] transition w-64"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 text-left">Order ID</th>
                <th className="px-6 py-3 text-left">Customer</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-right">Total</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-center">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {filteredOrders.map((o) => (
                <tr
                  key={o._id}
                  onClick={() => setSelectedOrder(o)}
                  className={`cursor-pointer transition ${
                    selectedOrder?._id === o._id
                      ? 'bg-orange-50/60'
                      : 'hover:bg-stone-50/60'
                  }`}
                >
                  <td className="px-6 py-3.5 font-mono text-xs text-stone-600">
                    #{(o._id || '').slice(-8).toUpperCase()}
                  </td>
                  <td className="px-6 py-3.5 text-stone-700 font-medium">
                    {o.user?.name || '—'}
                  </td>
                  <td className="px-6 py-3.5">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColor(statusLabel(o))}`}>
                      {statusLabel(o)}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right font-semibold text-stone-800">
                    {fmtCurrency(o.totalPrice)}
                  </td>
                  <td className="px-6 py-3.5 text-stone-500">{fmtDate(o.createdAt)}</td>
                  <td className="px-6 py-3.5 text-center">
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedOrder(o); }}
                      className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-[#ff5c26] transition"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-stone-400">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );

  const renderProducts = () => (
    <motion.div key="products" variants={tabVariants} initial="initial" animate="animate" exit="exit">
      <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
        <h3 className="text-lg font-bold text-stone-800">All Products</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search products…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-lg bg-white border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5c26]/30 focus:border-[#ff5c26] transition w-64"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredProducts.map((p, i) => (
          <motion.div
            key={p._id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden group"
          >
            <div className="relative h-44 overflow-hidden">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <button
                onClick={() => deleteProduct(p._id)}
                disabled={deletingId === p._id}
                className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-xl text-rose-500 hover:bg-rose-500 hover:text-white transition shadow-sm disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-stone-800 truncate">{p.name}</h4>
              <p className="text-xs text-stone-400 mt-0.5 capitalize">{p.category || 'Uncategorized'}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-lg font-bold text-[#ff5c26]">
                  {fmtCurrency(p.price)}
                </span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  (p.stock || p.countInStock || 0) > 0
                    ? 'bg-emerald-50 text-emerald-600'
                    : 'bg-rose-50 text-rose-600'
                }`}>
                  {(p.stock || p.countInStock || 0) > 0
                    ? `${p.stock || p.countInStock} in stock`
                    : 'Out of stock'}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-10 text-center text-stone-400">
            No products found.
          </div>
        )}
      </div>
    </motion.div>
  );

  const renderUsers = () => (
    <motion.div key="users" variants={tabVariants} initial="initial" animate="animate" exit="exit">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-100 flex items-center justify-between gap-4 flex-wrap">
          <h3 className="text-lg font-bold text-stone-800">All Users</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search users…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-lg bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5c26]/30 focus:border-[#ff5c26] transition w-64"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Role</th>
                <th className="px-6 py-3 text-left">Joined</th>
                <th className="px-6 py-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-50">
              {filteredUsers.map((u) => {
                const roleBadge =
                  u.role === 'Admin'
                    ? 'bg-violet-100 text-violet-700'
                    : u.role === 'Vendor'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-sky-100 text-sky-700';
                return (
                  <tr key={u._id} className="hover:bg-stone-50/60 transition">
                    <td className="px-6 py-3.5 font-medium text-stone-700">
                      {u.name}
                    </td>
                    <td className="px-6 py-3.5 text-stone-500">{u.email}</td>
                    <td className="px-6 py-3.5">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${roleBadge}`}>
                        {u.role || 'Customer'}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-stone-500">
                      {fmtDate(u.createdAt)}
                    </td>
                    <td className="px-6 py-3.5 text-center">
                      {u.role !== 'Admin' && (
                        <button
                          onClick={() => deleteUser(u._id)}
                          disabled={deletingId === u._id}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-stone-400 hover:text-rose-500 transition disabled:opacity-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-stone-400">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );

  const renderSettings = () => (
    <motion.div key="settings" variants={tabVariants} initial="initial" animate="animate" exit="exit">
      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 max-w-2xl">
        <h3 className="text-lg font-bold text-stone-800 mb-6">Platform Settings</h3>
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">
              Platform Name
            </label>
            <input
              type="text"
              defaultValue="Artisan's Corner"
              className="w-full border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5c26]/30 focus:border-[#ff5c26] transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">
              Platform Fee (%)
            </label>
            <input
              type="number"
              defaultValue={5}
              min={0}
              max={100}
              className="w-full border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5c26]/30 focus:border-[#ff5c26] transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-600 mb-1">
              Support Email
            </label>
            <input
              type="email"
              defaultValue="admin@artisanscorner.com"
              className="w-full border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5c26]/30 focus:border-[#ff5c26] transition"
            />
          </div>
          <button className="mt-2 px-6 py-2.5 bg-[#ff5c26] hover:bg-[#e5501f] text-white font-semibold rounded-lg transition-colors text-sm">
            Save Changes
          </button>
        </div>
      </div>
    </motion.div>
  );

  /* ────────── MAIN RENDER ────────── */
  if (!userInfo) return null;

  return (
    <div className="flex h-screen overflow-hidden font-sans">
      {/* ===== LEFT SIDEBAR ===== */}
      <aside className="hidden lg:flex flex-col w-[240px] shrink-0 bg-[#1a1d21] text-stone-300">
        {/* Logo area */}
        <div className="px-6 py-6 border-b border-white/5">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[#ff5c26] flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white text-base font-bold leading-tight">Admin Panel</h1>
              <p className="text-[10px] text-stone-500 tracking-widest uppercase">
                Artisan's Corner
              </p>
            </div>
          </div>
          {/* Admin user info */}
          <div className="flex items-center gap-3 bg-white/5 rounded-xl px-3 py-3">
            <div className="w-9 h-9 rounded-full bg-[#ff5c26] flex items-center justify-center text-white text-sm font-black shrink-0">
              {(userInfo?.name || 'A').charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-sm font-bold truncate">{userInfo?.name || 'Admin'}</p>
              <p className="text-stone-500 text-[10px] truncate">{userInfo?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { setActiveTab(item.key); setSearchTerm(''); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-[#fcf7f2] text-[#1a1d21] shadow-sm'
                    : 'text-stone-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon className="w-[18px] h-[18px]" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-[18px] h-[18px]" />
            Logout
          </button>
        </div>
      </aside>

      {/* ===== CENTER CONTENT ===== */}
      <main className="flex-1 bg-[#faf6f0] overflow-y-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-[#faf6f0]/80 backdrop-blur-md border-b border-stone-200/60">
          <div className="flex items-center justify-between px-6 lg:px-8 py-4">
            <div>
              <h2 className="text-xl font-bold text-stone-800 capitalize">
                {activeTab}
              </h2>
              <p className="text-xs text-stone-400 mt-0.5">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>

            {/* Mobile nav dropdown */}
            <div className="lg:hidden relative group">
              <button className="flex items-center gap-2 px-3 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-700">
                Menu <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-stone-100 py-2 hidden group-focus-within:block z-50">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => { setActiveTab(item.key); setSearchTerm(''); }}
                    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition ${
                      activeTab === item.key
                        ? 'bg-orange-50 text-[#ff5c26] font-semibold'
                        : 'text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
                <hr className="my-1 border-stone-100" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-rose-500 hover:bg-rose-50 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-stone-800 leading-tight">{userInfo?.name || 'Admin'}</p>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#ff5c26]">Administrator</span>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#ff5c26] to-red-600 flex items-center justify-center text-white text-sm font-black shadow-md">
                {(userInfo?.name || 'A').charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Content area */}
        <div className="px-6 lg:px-8 py-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4">
              <div className="w-10 h-10 border-4 border-stone-200 border-t-[#ff5c26] rounded-full animate-spin" />
              <p className="text-sm text-stone-400">Loading admin data…</p>
            </div>
          ) : error ? (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-6 max-w-lg mx-auto text-center">
              <p className="font-semibold mb-1">Something went wrong</p>
              <p className="text-sm">{error}</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'orders' && renderOrders()}
              {activeTab === 'products' && renderProducts()}
              {activeTab === 'users' && renderUsers()}
              {activeTab === 'settings' && renderSettings()}
            </AnimatePresence>
          )}
        </div>
      </main>

      {/* ===== RIGHT PANEL — Order Detail ===== */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.aside
            initial={{ x: 340, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 340, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className="hidden md:flex flex-col w-[340px] shrink-0 bg-white border-l border-stone-200 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur z-10 px-5 py-4 border-b border-stone-100 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-stone-800">
                  Order #{(selectedOrder._id || '').slice(-8).toUpperCase()}
                </h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColor(statusLabel(selectedOrder))}`}>
                    {statusLabel(selectedOrder)}
                  </span>
                  <span className="text-[11px] text-stone-400">
                    {fmtDate(selectedOrder.createdAt)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Customer info */}
            <div className="px-5 py-4 border-b border-stone-100">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold mb-2">
                Customer
              </p>
              <p className="text-sm font-semibold text-stone-800">
                {selectedOrder.user?.name || '—'}
              </p>
              <p className="text-xs text-stone-400 mt-0.5">
                {selectedOrder.user?.email || '—'}
              </p>
            </div>

            {/* Items */}
            <div className="px-5 py-4 flex-1">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold mb-3">
                Ordered Items
              </p>
              <div className="space-y-3">
                {(selectedOrder.orderItems || []).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-2.5 bg-stone-50 rounded-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-stone-700 truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Qty: {item.qty || item.quantity || 1} × {fmtCurrency(item.price)}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-stone-800 shrink-0">
                      {fmtCurrency((item.qty || item.quantity || 1) * item.price)}
                    </p>
                  </div>
                ))}
                {(!selectedOrder.orderItems || selectedOrder.orderItems.length === 0) && (
                  <p className="text-xs text-stone-400 text-center py-4">
                    No items in this order.
                  </p>
                )}
              </div>
            </div>

            {/* Total */}
            <div className="px-5 py-4 border-t border-stone-100 bg-stone-50/50">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-500">Total</span>
                <span className="text-xl font-bold text-stone-800">
                  {fmtCurrency(selectedOrder.totalPrice)}
                </span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboardPage;
