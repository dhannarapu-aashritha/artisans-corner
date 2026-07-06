const Product = require('../models/Product');
const Vendor = require('../models/Vendor');

// @desc    Fetch all products (with optional search/filtering)
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword ? {
      name: {
        $regex: req.query.keyword,
        $options: 'i',
      },
    } : {};
    
    const category = req.query.category ? { category: req.query.category } : {};

    const products = await Product.find({ ...keyword, ...category }).populate('vendor', 'storeName');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('vendor', 'storeName');
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Vendor
const createProduct = async (req, res) => {
  try {
    const { name, price, description, image, category, stock } = req.body;

    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor) {
      return res.status(404).json({ message: 'Vendor profile not found. Please create a store first.' });
    }

    const product = new Product({
      name,
      price,
      vendor: vendor._id,
      image: image || '/images/sample.jpg', // Placeholder
      category,
      stock,
      description,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Vendor
const updateProduct = async (req, res) => {
  try {
    const { name, price, description, image, category, stock } = req.body;

    const product = await Product.findById(req.params.id);
    const vendor = await Vendor.findOne({ user: req.user._id });

    if (product) {
      // Check if product belongs to the vendor (Admins are automatically authorized)
      if (req.user.role !== 'Admin' && (!vendor || product.vendor.toString() !== vendor._id.toString())) {
         return res.status(401).json({ message: 'Not authorized to update this product' });
      }

      product.name = name || product.name;
      product.price = price || product.price;
      product.description = description || product.description;
      product.image = image || product.image;
      product.category = category || product.category;
      product.stock = stock || product.stock;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Vendor
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const vendor = await Vendor.findOne({ user: req.user._id });

    if (product) {
       // Check if product belongs to the vendor (Admins are automatically authorized)
       if (req.user.role !== 'Admin' && (!vendor || product.vendor.toString() !== vendor._id.toString())) {
         return res.status(401).json({ message: 'Not authorized to delete this product' });
       }
       await Product.deleteOne({ _id: req.params.id });
       res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Review = require('../models/Review');
const Order = require('../models/Order');

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      const alreadyReviewed = await Review.findOne({ product: product._id, user: req.user._id });

      if (alreadyReviewed) {
        return res.status(400).json({ message: 'Product already reviewed' });
      }

      // Verify the user actually purchased the product
      const orders = await Order.find({ user: req.user._id, isPaid: true });
      const hasPurchased = orders.some(order => 
        order.orderItems.some(item => item.product.toString() === product._id.toString())
      );

      if (!hasPurchased) {
        return res.status(403).json({ message: 'Only verified buyers can leave a review.' });
      }

      const review = new Review({
        name: req.user.name,
        rating: Number(rating),
        comment,
        product: product._id,
        user: req.user._id,
      });

      await review.save();

      const reviews = await Review.find({ product: product._id });
      product.numReviews = reviews.length;
      product.ratings = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

      await product.save();
      res.status(201).json({ message: 'Review added' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
};
