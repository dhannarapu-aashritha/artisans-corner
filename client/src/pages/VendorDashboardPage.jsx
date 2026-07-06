import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Package, DollarSign, Store, Plus, X, BarChart, FileText } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const VendorDashboardPage = () => {
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Store form state
  const [storeName, setStoreName] = useState('');
  const [storeDescription, setStoreDescription] = useState('');
  const [showStoreForm, setShowStoreForm] = useState(false);

  // Product form state
  const [showProductForm, setShowProductForm] = useState(false);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productDesc, setProductDesc] = useState('');
  const [productCat, setProductCat] = useState('');
  const [productStock, setProductStock] = useState('');
  const [productImageFile, setProductImageFile] = useState(null);
  const [productImageUrl, setProductImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (!userInfo || userInfo.role !== 'Vendor') {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        
        try {
          const { data: storeData } = await axios.get('http://localhost:5000/api/vendors/my-store', config);
          setStore(storeData);
        } catch (storeErr) {
          if (storeErr.response?.status !== 404) throw storeErr;
        }
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  useEffect(() => {
    if (store) {
      const fetchVendorData = async () => {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data: prods } = await axios.get('http://localhost:5000/api/products');
        setProducts(prods.filter(p => p.vendor && p.vendor._id === store._id));

        try {
          const { data: an } = await axios.get('http://localhost:5000/api/vendors/analytics', config);
          setAnalytics(an);
        } catch (err) {
          console.error("Analytics fetch error", err);
        }
      };
      fetchVendorData();
    }
  }, [store, userInfo?.token]);

  const createStoreHandler = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.post('http://localhost:5000/api/vendors', { storeName, description: storeDescription }, config);
      setStore(data);
      setShowStoreForm(false);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const addProductHandler = async (e) => {
    e.preventDefault();
    setUploading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      // Fallback order: custom URL -> default placeholder
      let imageUrl = productImageUrl || 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=400&auto=format&fit=crop';
      
      if (productImageFile) {
        try {
          const formData = new FormData();
          formData.append('image', productImageFile);
          const uploadConfig = { headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${userInfo.token}` } };
          const { data: uploadData } = await axios.post('http://localhost:5000/api/upload', formData, uploadConfig);
          imageUrl = uploadData.url;
        } catch (uploadErr) {
          console.warn("File upload failed, falling back to direct URL or placeholder", uploadErr);
          if (!productImageUrl) {
            alert("Image upload failed (server cloud storage may not be configured). Using standard placeholder image instead.");
          }
        }
      }

      const newProduct = {
        name: productName,
        price: Number(productPrice),
        description: productDesc,
        category: productCat,
        stock: Number(productStock),
        image: imageUrl
      };
      
      const { data } = await axios.post('http://localhost:5000/api/products', newProduct, config);
      setProducts([...products, { ...data, vendor: store }]);
      setShowProductForm(false);
      
      setProductName(''); 
      setProductPrice(''); 
      setProductDesc(''); 
      setProductCat(''); 
      setProductStock(''); 
      setProductImageFile(null);
      setProductImageUrl('');
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center gap-4">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-4 border-stone-200" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-600 animate-spin" />
        </div>
        <p className="text-stone-500 text-sm font-medium">Loading vendor dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50/50 font-sans">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-500 py-10 px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-md border border-white/30">
              <Store className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-amber-100 text-xs font-bold uppercase tracking-widest mb-0.5">Vendor Dashboard</p>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                {userInfo?.name}
              </h1>
              <p className="text-amber-200 text-sm mt-0.5">{userInfo?.email}</p>
            </div>
          </div>
          <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xs font-bold uppercase tracking-widest">
            🏪 Vendor
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {!store ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-3xl shadow-sm text-center border border-stone-200/50 max-w-md mx-auto"
          >
            <Store className="mx-auto h-12 w-12 text-stone-400 mb-4" />
            <h3 className="text-xl font-bold text-stone-900 mb-2">You haven't set up a store yet!</h3>
            <p className="text-stone-500 text-sm mb-6">Create your store profile to start listing artisan crafts.</p>
            
            {!showStoreForm ? (
              <button
                onClick={() => setShowStoreForm(true)}
                className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-xl font-bold transition shadow-sm"
              >
                Create Store Profile
              </button>
            ) : (
              <form onSubmit={createStoreHandler} className="text-left space-y-4 pt-4 border-t border-stone-100">
                <div className="relative">
                  <input
                    required
                    type="text"
                    id="storeName"
                    placeholder=" "
                    className="peer w-full px-4 py-3 bg-stone-50/50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                  />
                  <label
                    htmlFor="storeName"
                    className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                               peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                               peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                               [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                  >
                    Store Name
                  </label>
                </div>
                
                <div className="relative">
                  <textarea
                    id="storeDescription"
                    placeholder=" "
                    className="peer w-full px-4 py-3 bg-stone-50/50 focus:bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950 resize-none"
                    rows="3"
                    value={storeDescription}
                    onChange={(e) => setStoreDescription(e.target.value)}
                  />
                  <label
                    htmlFor="storeDescription"
                    className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                               peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                               peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                               [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                  >
                    Store Description...
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-bold transition shadow-md"
                >
                  Save Store
                </button>
              </form>
            )}
          </motion.div>
        ) : (
          <div className="space-y-8">
            {/* Metrics cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Store, color: "bg-emerald-50 text-emerald-600", label: "Store Name", value: store.storeName },
                { icon: Package, color: "bg-blue-50 text-blue-600", label: "Total Products", value: products.length },
                { icon: DollarSign, color: "bg-amber-50 text-amber-600", label: "Total Earnings", value: `$${analytics?.totalEarnings ? Number(analytics.totalEarnings).toFixed(2) : '0.00'}` },
                { icon: BarChart, color: "bg-purple-50 text-purple-600", label: "Items Sold", value: analytics?.totalSales || 0 }
              ].map((card) => (
                <div key={card.label} className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200/50 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className={`p-3 rounded-2xl ${card.color}`}>
                    <card.icon className="h-6 w-6" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-stone-400 font-semibold uppercase tracking-wider">{card.label}</p>
                    <p className="text-xl font-bold text-stone-900 truncate mt-0.5">{card.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sales Chart */}
            {analytics?.salesHistory?.length > 0 && (
              <div className="bg-white rounded-3xl shadow-sm border border-stone-200/50 p-6 sm:p-8">
                <h3 className="text-lg font-bold text-stone-900 mb-6 flex items-center gap-2">
                  <BarChart className="h-5 w-5 text-amber-600" /> Sales Trend
                </h3>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analytics.salesHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" />
                      <XAxis dataKey="date" stroke="#a8a29e" fontSize={12} />
                      <YAxis stroke="#a8a29e" fontSize={12} />
                      <Tooltip />
                      <Line type="monotone" dataKey="orders" stroke="#d97706" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Products Table/List Card */}
            <div className="bg-white rounded-3xl shadow-sm border border-stone-200/50 overflow-hidden">
              <div className="px-6 py-5 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
                <h3 className="text-lg font-bold text-stone-900">My Gallery Products</h3>
                <button
                  onClick={() => setShowProductForm(!showProductForm)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm transition flex items-center gap-1.5 shadow-sm"
                >
                  {showProductForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  {showProductForm ? 'Cancel' : 'Add Product'}
                </button>
              </div>
              
              <AnimatePresence>
                {showProductForm && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden border-b border-stone-100 bg-amber-50/10"
                  >
                    <form onSubmit={addProductHandler} className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                      
                      {/* Name */}
                      <div className="relative">
                        <input
                          required
                          type="text"
                          id="prodName"
                          placeholder=" "
                          className="peer w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                          value={productName}
                          onChange={(e) => setProductName(e.target.value)}
                        />
                        <label
                          htmlFor="prodName"
                          className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                                     peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                     peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                                     [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                        >
                          Product Name
                        </label>
                      </div>

                      {/* Category */}
                      <div className="relative">
                        <input
                          required
                          type="text"
                          id="prodCat"
                          placeholder=" "
                          className="peer w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                          value={productCat}
                          onChange={(e) => setProductCat(e.target.value)}
                        />
                        <label
                          htmlFor="prodCat"
                          className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                                     peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                     peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                                     [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                        >
                          Category (e.g. Pottery, Leather)
                        </label>
                      </div>

                      {/* Price */}
                      <div className="relative">
                        <input
                          required
                          type="number"
                          min="0"
                          step="0.01"
                          id="prodPrice"
                          placeholder=" "
                          className="peer w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                          value={productPrice}
                          onChange={(e) => setProductPrice(e.target.value)}
                        />
                        <label
                          htmlFor="prodPrice"
                          className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                                     peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                     peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                                     [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                        >
                          Price ($)
                        </label>
                      </div>

                      {/* Stock */}
                      <div className="relative">
                        <input
                          required
                          type="number"
                          min="0"
                          id="prodStock"
                          placeholder=" "
                          className="peer w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950"
                          value={productStock}
                          onChange={(e) => setProductStock(e.target.value)}
                        />
                        <label
                          htmlFor="prodStock"
                          className="absolute left-4 top-3 text-stone-400 text-xs transition-all pointer-events-none
                                     peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                     peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                                     [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                        >
                          Stock Quantity
                        </label>
                      </div>

                      {/* Image Upload */}
                      <div className="flex flex-col gap-1">
                        <label className="block text-xs font-semibold text-stone-400 uppercase">Product Image File</label>
                        <input
                          type="file"
                          accept="image/*"
                          className="mt-1 w-full border border-stone-200 p-2.5 rounded-xl bg-white text-sm"
                          onChange={(e) => setProductImageFile(e.target.files[0])}
                        />
                      </div>

                      {/* Image URL fallback */}
                      <div className="relative pt-5">
                        <input
                          type="text"
                          id="prodImageUrl"
                          placeholder=" "
                          className="peer w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-955"
                          value={productImageUrl}
                          onChange={(e) => setProductImageUrl(e.target.value)}
                        />
                        <label
                          htmlFor="prodImageUrl"
                          className="absolute left-4 top-8 text-stone-400 text-sm transition-all pointer-events-none
                                     peer-placeholder-shown:top-8 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                     peer-focus:top-6 peer-focus:text-[10px] peer-focus:text-amber-600
                                     [:not(:placeholder-shown)]:top-6 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                        >
                          Or enter direct Image URL (Resilient Fallback)
                        </label>
                      </div>

                      {/* Description */}
                      <div className="md:col-span-2 relative">
                        <textarea
                          required
                          id="prodDesc"
                          placeholder=" "
                          className="peer w-full px-4 py-3 bg-white border border-stone-200 rounded-xl outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all text-sm text-stone-950 resize-none"
                          rows="4"
                          value={productDesc}
                          onChange={(e) => setProductDesc(e.target.value)}
                        />
                        <label
                          htmlFor="prodDesc"
                          className="absolute left-4 top-3 text-stone-400 text-sm transition-all pointer-events-none
                                     peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-stone-400
                                     peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-amber-600
                                     [:not(:placeholder-shown)]:top-1 [:not(:placeholder-shown)]:text-[10px] [:not(:placeholder-shown)]:text-stone-500"
                        >
                          Product Description...
                        </label>
                      </div>

                      {/* Submit */}
                      <div className="md:col-span-2">
                        <button
                          type="submit"
                          disabled={uploading}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition shadow-md disabled:opacity-50"
                        >
                          {uploading ? 'Adding to Gallery...' : 'Save Product'}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {products.length === 0 ? (
                <div className="p-12 text-center text-stone-400 flex flex-col items-center justify-center">
                  <Package className="h-10 w-10 text-stone-300 mb-2" />
                  <p className="font-semibold">No products listed yet</p>
                  <p className="text-xs mt-0.5">Click "Add Product" to showcase your handmade goods.</p>
                </div>
              ) : (
                <div className="divide-y divide-stone-100">
                  {products.map(p => (
                    <div key={p._id} className="p-5 flex items-center justify-between hover:bg-stone-50/50 transition">
                      <div className="flex items-center gap-4 overflow-hidden">
                        <img src={p.image} className="w-16 h-16 object-cover rounded-xl shadow-sm border border-stone-100 shrink-0" alt={p.name} />
                        <div className="overflow-hidden">
                          <p className="font-bold text-stone-900 truncate">{p.name}</p>
                          <p className="text-xs text-stone-550 mt-1">
                            <span className="text-[#ff5c26] font-extrabold">${p.price.toFixed(2)}</span>
                            <span className="mx-2 text-stone-300">•</span>
                            <span className="font-semibold">{p.stock} in stock</span>
                            <span className="mx-2 text-stone-300">•</span>
                            <span className="bg-stone-100 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider text-stone-500">{p.category}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorDashboardPage;
