const Vendor = require('../models/Vendor');

// @desc    Create or update vendor store
// @route   POST /api/vendors
// @access  Private/Vendor
const createOrUpdateStore = async (req, res) => {
  try {
    const { storeName, description } = req.body;

    let vendor = await Vendor.findOne({ user: req.user._id });

    if (vendor) {
      vendor.storeName = storeName;
      vendor.description = description;
      const updatedVendor = await vendor.save();
      return res.json(updatedVendor);
    }

    vendor = new Vendor({
      user: req.user._id,
      storeName,
      description,
    });

    const createdVendor = await vendor.save();
    res.status(201).json(createdVendor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get vendor store details
// @route   GET /api/vendors/my-store
// @access  Private/Vendor
const getMyStore = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (vendor) {
      res.json(vendor);
    } else {
      res.status(404).json({ message: 'Store not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get public vendor store details by id
// @route   GET /api/vendors/:id
// @access  Public
const getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id).populate('user', 'name email');
    if (vendor) {
      res.json(vendor);
    } else {
      res.status(404).json({ message: 'Vendor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get vendor analytics
// @route   GET /api/vendors/analytics
// @access  Private/Vendor
const getVendorAnalytics = async (req, res) => {
  try {
    const store = await Vendor.findOne({ user: req.user._id });
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    // Find all orders that contain at least one product from this vendor
    // In a real high-volume app, this would use MongoDB Aggregation pipelines.
    // For this scope, we can fetch paid orders and filter.
    const Order = require('../models/Order');
    const Product = require('../models/Product');
    
    // Get all products for this vendor
    const vendorProducts = await Product.find({ vendor: store._id });
    const vendorProductIds = vendorProducts.map(p => p._id.toString());

    const allPaidOrders = await Order.find({ isPaid: true });
    
    let totalEarnings = 0;
    let totalSales = 0;
    const salesHistory = {};

    allPaidOrders.forEach(order => {
      let orderContributesToVendor = false;
      
      order.orderItems.forEach(item => {
        if (vendorProductIds.includes(item.product.toString())) {
          orderContributesToVendor = true;
          // Calculate vendor's 95% cut for this specific item
          totalEarnings += (item.price * item.qty) * 0.95;
          totalSales += item.qty;
        }
      });

      if (orderContributesToVendor) {
        const dateString = order.createdAt.toISOString().substring(0, 10);
        salesHistory[dateString] = (salesHistory[dateString] || 0) + 1;
      }
    });

    const formattedHistory = Object.keys(salesHistory).map(date => ({
      date,
      orders: salesHistory[date]
    })).sort((a, b) => new Date(a.date) - new Date(b.date));

    res.json({
      totalEarnings: totalEarnings.toFixed(2),
      totalSales,
      salesHistory: formattedHistory
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all vendors (Admin)
// @route   GET /api/vendors/all
// @access  Private/Admin
const getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find({}).populate('user', 'name email');
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrUpdateStore,
  getMyStore,
  getVendorById,
  getVendorAnalytics,
  getVendors
};
