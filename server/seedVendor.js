const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Vendor = require('./models/Vendor');
const Product = require('./models/Product');

const seedVendor = async () => {
  try {
    // Connect to MongoDB
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');

    const email = 'vendor@123';

    // 1. Create or Find User
    let user = await User.findOne({ email });
    if (!user) {
      console.log('Creating user...');
      user = new User({
        name: 'Demo Artisan',
        email,
        password: '123456',
        role: 'Vendor'
      });
      await user.save();
      console.log('User created:', user._id);
    } else {
      console.log('User already exists:', user._id);
    }

    // 2. Create or Find Vendor Store
    let store = await Vendor.findOne({ user: user._id });
    if (!store) {
      console.log('Creating store...');
      store = new Vendor({
        user: user._id,
        storeName: 'Handcrafted Wonders',
        description: 'Unique handcrafted items made with love and passion.',
      });
      await store.save();
      console.log('Store created:', store._id);
    } else {
      console.log('Store already exists:', store._id);
    }

    // 3. Add Products
    console.log('Adding products...');
    const products = [
      {
        name: 'Handwoven Boho Macrame Wall Hanging',
        price: 45.99,
        description: 'Beautiful large handmade macrame wall hanging, perfect for adding a bohemian touch to any room.',
        category: 'Home Decor',
        stock: 10,
        image: 'https://images.unsplash.com/photo-1522758971460-1d21eed7dc1d?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Rustic Ceramic Coffee Mug',
        price: 24.50,
        description: 'Hand-thrown pottery mug with a beautiful earthy glaze. Holds 12oz of your favorite beverage.',
        category: 'Pottery',
        stock: 25,
        image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Scented Soy Wax Candle - Lavender Woods',
        price: 18.00,
        description: 'Hand-poured 100% natural soy wax candle infused with lavender and cedarwood essential oils.',
        category: 'Candles',
        stock: 50,
        image: 'https://images.unsplash.com/photo-1602874801007-bd458cb6c975?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Artisan Leather Tote Bag',
        price: 120.00,
        description: 'Genuine full-grain leather tote bag, hand-stitched for extreme durability and timeless style.',
        category: 'Accessories',
        stock: 5,
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Hand-painted Ceramic Flower Vase',
        price: 34.99,
        description: 'Elegant hand-painted clay vase with floral patterns. Waterproof glaze inside, perfect for fresh blooms.',
        category: 'Pottery',
        stock: 15,
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Handcrafted Oak Wood Cutting Board',
        price: 55.00,
        description: 'Solid oak wood cutting board, treated with food-safe mineral oil. Double-sided use with juice groove.',
        category: 'Kitchenware',
        stock: 12,
        image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Handmade Silver Turquoise Ring',
        price: 65.00,
        description: 'Sterling silver ring featuring a hand-cut natural turquoise stone. Classic southwestern design.',
        category: 'Jewelry',
        stock: 8,
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Organic Lavender Honey Soap Bar',
        price: 9.50,
        description: 'All-natural cold process soap made with organic goat milk, lavender buds, and raw wildflower honey.',
        category: 'Bath & Body',
        stock: 100,
        image: 'https://images.unsplash.com/photo-1607006342411-b01354879995?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Handcrafted Decorative Throw Pillow',
        price: 29.99,
        description: 'Textured throw pillow cover woven with organic cotton thread. Cozy addition to any sofa or bed.',
        category: 'Home Decor',
        stock: 20,
        image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      },
      {
        name: 'Minimalist Clay Incense Holder',
        price: 15.00,
        description: 'Handmade ceramic incense burner with a sleek, minimalist aesthetic. Easy to clean ash tray.',
        category: 'Pottery',
        stock: 40,
        image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=600&auto=format&fit=crop',
        vendor: store._id
      }
    ];

    for (const prodData of products) {
      const exists = await Product.findOne({ name: prodData.name, vendor: store._id });
      if (!exists) {
        const product = new Product(prodData);
        await product.save();
        console.log('Added product:', product.name);
      } else {
        console.log('Product already exists:', prodData.name);
      }
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedVendor();
