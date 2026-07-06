import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Mail, Lock, Eye, EyeOff, AlertCircle,
  ShoppingBag, Store, Check, CheckCircle2, Circle, Sparkles
} from 'lucide-react';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Customer');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '';

  const isMinLength = password.length >= 6;
  const hasNumber = /[0-9]/.test(password);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!isMinLength) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/register', { name, email, password, role });
      localStorage.setItem('userInfo', JSON.stringify(data));
      window.dispatchEvent(new Event('userInfoChanged'));
      if (redirect) {
        navigate(`/${redirect}`);
      } else if (data.role === 'Admin') {
        navigate('/admin-dashboard');
      } else if (data.role === 'Vendor') {
        navigate('/vendor-dashboard');
      } else {
        navigate('/customer-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf6f1] font-sans flex flex-col">
      {/* Page title bar */}
      <div className="bg-white border-b border-stone-100 py-8 text-center">
        <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Create Account</h1>
        <p className="text-stone-500 mt-1 text-sm">Join the Artisan's Corner community today</p>
      </div>

      {/* Main content */}
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full max-w-2xl"
        >
          <div className="bg-white rounded-3xl shadow-xl border border-stone-100 p-8 sm:p-12">

            {/* Header */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 bg-orange-50 text-[#ff5c26] px-4 py-2 rounded-full text-sm font-bold mb-5 border border-orange-100">
                <Sparkles className="w-4 h-4" />
                New Account
              </div>
              <h2 className="text-3xl font-black text-stone-900 leading-tight">
                Welcome to Artisan's Corner
              </h2>
              <p className="text-stone-500 mt-2">
                Fill in your details below to get started
              </p>
            </div>

            {/* Error */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl mb-6 text-sm overflow-hidden"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-rose-500" />
                  <div>
                    <span className="font-bold">Registration failed: </span>
                    {error}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={submitHandler} className="space-y-5">

              {/* Full Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-stone-400" />
                  </div>
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g. John Doe"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-stone-50 border-2 border-stone-200 rounded-2xl outline-none focus:border-[#ff5c26] focus:bg-white focus:ring-1 focus:ring-[#ff5c26]/20 transition-all text-stone-900 font-medium placeholder-stone-400"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-stone-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-stone-50 border-2 border-stone-200 rounded-2xl outline-none focus:border-[#ff5c26] focus:bg-white focus:ring-1 focus:ring-[#ff5c26]/20 transition-all text-stone-900 font-medium placeholder-stone-400"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-stone-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-stone-400" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Min. 6 characters"
                    required
                    className="w-full pl-12 pr-14 py-4 bg-stone-50 border-2 border-stone-200 rounded-2xl outline-none focus:border-[#ff5c26] focus:bg-white focus:ring-1 focus:ring-[#ff5c26]/20 transition-all text-stone-900 font-medium placeholder-stone-400"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-stone-400 hover:text-stone-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                {/* Password strength bars */}
                <AnimatePresence>
                  {password.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 space-y-2"
                    >
                      <div className="flex gap-1.5">
                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${isMinLength ? 'bg-emerald-400' : 'bg-stone-200'}`} />
                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${hasNumber ? 'bg-emerald-400' : 'bg-stone-200'}`} />
                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${isMinLength && hasNumber ? 'bg-emerald-400' : 'bg-stone-200'}`} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 text-xs">
                          {isMinLength
                            ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                            : <Circle className="h-3.5 w-3.5 text-stone-300 shrink-0" />}
                          <span className={isMinLength ? 'text-emerald-600 font-semibold' : 'text-stone-400'}>
                            At least 6 characters
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          {hasNumber
                            ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                            : <Circle className="h-3.5 w-3.5 text-stone-300 shrink-0" />}
                          <span className={hasNumber ? 'text-emerald-600 font-semibold' : 'text-stone-400'}>
                            Contains at least one number
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Account Type */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-3">
                  Account Type
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {/* Customer */}
                  <button
                    type="button"
                    onClick={() => setRole('Customer')}
                    className={`relative flex flex-col items-start p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                      role === 'Customer'
                        ? 'border-[#ff5c26] bg-orange-50/60 shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    {role === 'Customer' && (
                      <span className="absolute top-3.5 right-3.5 w-5 h-5 bg-[#ff5c26] rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white stroke-[3]" />
                      </span>
                    )}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                      role === 'Customer' ? 'bg-[#ff5c26] text-white' : 'bg-stone-100 text-stone-500'
                    }`}>
                      <ShoppingBag className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-stone-900 text-sm block">Customer</span>
                    <span className="text-xs text-stone-500 mt-1 leading-snug">Shop & discover artisan crafts</span>
                  </button>

                  {/* Vendor */}
                  <button
                    type="button"
                    onClick={() => setRole('Vendor')}
                    className={`relative flex flex-col items-start p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                      role === 'Vendor'
                        ? 'border-[#ff5c26] bg-orange-50/60 shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    {role === 'Vendor' && (
                      <span className="absolute top-3.5 right-3.5 w-5 h-5 bg-[#ff5c26] rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white stroke-[3]" />
                      </span>
                    )}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                      role === 'Vendor' ? 'bg-[#ff5c26] text-white' : 'bg-stone-100 text-stone-500'
                    }`}>
                      <Store className="h-5 w-5" />
                    </div>
                    <span className="font-bold text-stone-900 text-sm block">Vendor</span>
                    <span className="text-xs text-stone-500 mt-1 leading-snug">Sell your handmade creations</span>
                  </button>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#ff5c26] hover:bg-[#e04b18] disabled:opacity-70 text-white font-black rounded-2xl transition-all duration-200 shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-200 text-lg mt-2 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Create My Account
                  </>
                )}
              </motion.button>
            </form>

            {/* Footer link */}
            <p className="mt-7 text-center text-sm text-stone-500 border-t border-stone-100 pt-6">
              Already have an account?{' '}
              <Link
                to={redirect ? `/login?redirect=${redirect}` : '/login'}
                className="text-[#ff5c26] font-bold hover:text-[#e04b18] hover:underline transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
