import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Store, FileText, ChevronDown, LayoutDashboard, Shield } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // Read user info reactively
  useEffect(() => {
    const readUserInfo = () => {
      const stored = localStorage.getItem('userInfo');
      setUserInfo(stored ? JSON.parse(stored) : null);
    };
    readUserInfo();
    // Listen for storage events from other tabs and custom events from same tab
    window.addEventListener('storage', readUserInfo);
    window.addEventListener('userInfoChanged', readUserInfo);
    return () => {
      window.removeEventListener('storage', readUserInfo);
      window.removeEventListener('userInfoChanged', readUserInfo);
    };
  }, []);

  useEffect(() => {
    const updateCount = () => {
      const items = JSON.parse(localStorage.getItem('cartItems')) || [];
      setCartCount(items.reduce((acc, item) => acc + item.qty, 0));
    };
    updateCount();
    window.addEventListener('storage', updateCount);
    return () => window.removeEventListener('storage', updateCount);
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    setUserInfo(null);
    setShowUserDropdown(false);
    navigate('/login');
  };

  // Determine dashboard link based on role
  const getDashboardLink = () => {
    if (!userInfo) return null;
    if (userInfo.role === 'Admin') return { to: '/admin-dashboard', label: 'Admin Dashboard', icon: Shield };
    if (userInfo.role === 'Vendor') return { to: '/vendor-dashboard', label: 'Vendor Dashboard', icon: Store };
    return { to: '/customer-dashboard', label: 'My Dashboard', icon: LayoutDashboard };
  };

  const dashboardLink = getDashboardLink();

  return (
    <nav className="bg-white border-b border-stone-100 font-sans sticky top-0 z-50 shadow-sm/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Left: Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-black tracking-tight flex items-center gap-0.5">
              <span className="text-stone-900 font-extrabold">Artisan's</span>
              <span className="text-[#ff5c26] font-bold">Corner</span>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-stone-600 hover:text-[#ff5c26] font-medium text-[15px] transition-colors duration-200">
              Home
            </Link>
            <Link to="/products" className="text-stone-600 hover:text-[#ff5c26] font-medium text-[15px] transition-colors duration-200">
              Shop
            </Link>
            <Link to="/about" className="text-stone-600 hover:text-[#ff5c26] font-medium text-[15px] transition-colors duration-200">
              About
            </Link>
            <Link to="/contact" className="text-[#ff5c26] hover:text-[#e04b18] font-semibold text-[15px] transition-colors duration-200">
              Contact
            </Link>
          </div>

          {/* Right: Icons (Cart & Profile) */}
          <div className="flex items-center space-x-6">
            
            {/* Cart Icon with badge */}
            <Link to="/cart" className="flex items-center text-stone-700 hover:text-[#ff5c26] transition-colors duration-200 relative p-1.5 hover:bg-stone-50 rounded-full">
              <ShoppingCart className="h-[22px] w-[22px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ff5c26] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile Dropdown or Login */}
            {userInfo ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center gap-1.5 text-stone-700 hover:text-[#ff5c26] transition-colors duration-200 p-1.5 hover:bg-stone-50 rounded-full focus:outline-none"
                >
                  <User className="h-[22px] w-[22px]" />
                  <ChevronDown className="h-4 w-4 text-stone-400" />
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-3 w-64 bg-white border border-stone-100 rounded-2xl shadow-xl py-2 z-50 transform origin-top-right transition-all">
                    <div className="px-4 py-3 border-b border-stone-50">
                      <p className="text-xs text-stone-400 font-medium">Signed in as</p>
                      <p className="text-sm font-bold text-stone-800 truncate">{userInfo.name}</p>
                      <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-orange-100 text-orange-600">
                        {userInfo.role}
                      </span>
                    </div>

                    {/* Role-based Dashboard link */}
                    {dashboardLink && (
                      <Link
                        to={dashboardLink.to}
                        onClick={() => setShowUserDropdown(false)}
                        className="flex items-center px-4 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-[#ff5c26] transition-colors font-medium"
                      >
                        <dashboardLink.icon className="h-4 w-4 mr-2.5 text-stone-400" />
                        {dashboardLink.label}
                      </Link>
                    )}

                    {/* My Orders - for non-admin */}
                    {userInfo.role !== 'Admin' && (
                      <Link
                        to="/order-history"
                        onClick={() => setShowUserDropdown(false)}
                        className="flex items-center px-4 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-[#ff5c26] transition-colors"
                      >
                        <FileText className="h-4 w-4 mr-2.5 text-stone-400" />
                        My Orders
                      </Link>
                    )}

                    <button
                      onClick={logoutHandler}
                      className="w-full flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-stone-50 mt-1"
                    >
                      <LogOut className="h-4 w-4 mr-2.5 text-red-500" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center text-stone-700 hover:text-[#ff5c26] transition-colors duration-200 p-1.5 hover:bg-stone-50 rounded-full">
                <User className="h-[22px] w-[22px]" />
              </Link>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
