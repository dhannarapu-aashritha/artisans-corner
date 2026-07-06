import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import loginIllustration from '../assets/login_illustration.png';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberPassword, setRememberPassword] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '';

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      // Notify Navbar in same tab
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
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f9] font-sans flex flex-col">
      {/* Title Header Banner */}
      <div className="bg-[#fcf7f2] py-10 text-center border-b border-stone-200/50">
        <h1 className="text-3xl font-extrabold text-stone-900 tracking-tight">Log In</h1>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow flex items-center justify-center py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-[32px] shadow-2xl border border-stone-200/40 p-8 sm:p-12 md:p-16 max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Side: Illustration */}
          <div className="flex justify-center items-center bg-white p-4">
            <img
              src={loginIllustration}
              alt="Welcome Illustration"
              className="w-full max-w-[460px] lg:max-w-[480px] h-auto object-contain"
            />
          </div>

          {/* Right Side: Form */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-stone-900 leading-tight tracking-tight">
                Welcome Back. Please Log In To Your Account.
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: [0, -10, 10, -10, 10, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-700 p-5 rounded-2xl text-base"
                >
                  <AlertCircle className="h-6 w-6 shrink-0 mt-0.5 text-rose-500" />
                  <div>
                    <span className="font-bold">Sign in failed: </span>
                    {error}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={submitHandler} className="space-y-6">
              {/* Email Input */}
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  placeholder="abcemail@gmail.com"
                  required
                  className="w-full px-6 py-5 bg-white border-2 border-stone-200/80 rounded-2xl outline-none focus:border-[#ff5c26] focus:ring-1 focus:ring-[#ff5c26] transition-all text-stone-900 text-lg font-sans shadow-sm placeholder-stone-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password Input */}
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="********"
                  required
                  className="w-full pl-6 pr-14 py-5 bg-white border-2 border-stone-200/80 rounded-2xl outline-none focus:border-[#ff5c26] focus:ring-1 focus:ring-[#ff5c26] transition-all text-stone-900 text-lg font-sans shadow-sm placeholder-stone-400"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-5 flex items-center text-stone-400 hover:text-stone-600 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-6 w-6" /> : <Eye className="h-6 w-6" />}
                </button>
              </div>

              {/* Controls: Remember & Forget */}
              <div className="flex items-center justify-between pt-1">
                {/* Custom Toggle Switch */}
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setRememberPassword(!rememberPassword)}
                    className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      rememberPassword ? 'bg-[#ff5c26]' : 'bg-stone-200'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        rememberPassword ? 'translate-x-7' : 'translate-x-0'
                      }`}
                    />
                  </button>
                  <span className="ml-3.5 text-base text-stone-500 font-semibold select-none">
                    Remember Password
                  </span>
                </div>

                <a
                  href="#"
                  className="text-base font-bold text-[#ff5c26] hover:text-[#e04b18] hover:underline transition-colors"
                >
                  Forget Password ?
                </a>
              </div>

              {/* Button Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-14 py-4.5 bg-[#ff5c26] hover:bg-[#e04b18] text-white font-black rounded-2xl transition duration-200 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#ff5c26] focus:ring-offset-2 text-center text-lg"
                >
                  Login
                </button>
                <Link
                  to={redirect ? `/register?redirect=${redirect}` : "/register"}
                  className="w-full sm:w-auto px-10 py-4.5 bg-white border-2 border-stone-200 hover:bg-stone-50 text-stone-700 font-black rounded-2xl transition duration-200 shadow-md hover:shadow-lg text-center text-lg"
                >
                  Create Account
                </Link>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
