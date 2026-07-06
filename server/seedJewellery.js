const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Vendor = require('./models/Vendor');
const Product = require('./models/Product');

const seedJewellery = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');

    const email = 'vendor@gmail.com';

    // 1. Find vendor user
    let user = await User.findOne({ email });
    if (!user) {
      console.log('Creating vendor user...');
      user = new User({
        name: 'Aishwarya Ladies Stores',
        email,
        password: 'vendor',
        role: 'Vendor',
      });
      await user.save();
      console.log('User created:', user._id);
    } else {
      console.log('User found:', user._id, user.name);
    }

    // 2. Find or create Vendor Store
    let store = await Vendor.findOne({ user: user._id });
    if (!store) {
      console.log('Creating store...');
      store = new Vendor({
        user: user._id,
        storeName: 'Aishwarya Ladies Stores',
        description: 'Exquisite handcrafted jewellery for every occasion — from everyday sparkle to royal traditional sets.',
      });
      await store.save();
      console.log('Store created:', store._id);
    } else {
      console.log('Store already exists:', store._id, store.storeName);
    }

    // 3. Remove all old products for this store and re-seed fresh
    console.log('\nClearing old products for this store...');
    const deleted = await Product.deleteMany({ vendor: store._id });
    console.log(`Deleted ${deleted.deletedCount} old products.`);

    // 4. All-new products with 100% unique, role-appropriate Unsplash images
    const products = [
      // 👂 Earrings
      {
        name: 'Gold-Plated Minimal Bar Earrings',
        price: 12.99,
        description: 'Delicate gold-plated bar drop earrings — clean vertical lines perfect for daily casual or office wear.',
        category: 'Earrings',
        stock: 60,
        image: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e76?q=80&w=600&auto=format&fit=crop',
        ratings: 4.7, numReviews: 134, vendor: store._id,
      },
      {
        name: 'Silver Twisted Hoop Earrings',
        price: 9.49,
        description: 'Classic sterling silver twisted hoops with a brushed finish. Lightweight and comfortable for all-day wear. 25mm diameter.',
        category: 'Earrings',
        stock: 80,
        image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=600&auto=format&fit=crop',
        ratings: 4.5, numReviews: 98, vendor: store._id,
      },
      {
        name: 'Dainty Pearl Stud Earrings',
        price: 8.99,
        description: 'Freshwater pearl studs in a simple prong setting. Timeless and elegant — suited for office, college, or casual outings.',
        category: 'Earrings',
        stock: 100,
        image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 210, vendor: store._id,
      },
      {
        name: 'Crystal Chandelier Drop Earrings',
        price: 24.99,
        description: 'Stunning Swarovski-inspired crystal chandelier earrings in a gold-tone setting. Perfect for parties, weddings, and festive events.',
        category: 'Earrings',
        stock: 35,
        image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=600&auto=format&fit=crop',
        ratings: 4.9, numReviews: 176, vendor: store._id,
      },
      {
        name: 'Sequin Fabric & Bead Clutch Earrings',
        price: 17.99,
        description: 'Oversized statement earrings with sequin fabric and bead tassels — dramatic and eye-catching for evening parties.',
        category: 'Earrings',
        stock: 30,
        image: 'https://images.unsplash.com/photo-1629578747467-e6b99e06d7b1?q=80&w=600&auto=format&fit=crop',
        ratings: 4.5, numReviews: 63, vendor: store._id,
      },
      {
        name: 'Boho Feather Tassel Earrings',
        price: 13.49,
        description: 'Long cascading feather and tassel earrings with turquoise bead accents. Handmade bohemian style for festivals.',
        category: 'Earrings',
        stock: 40,
        image: 'https://images.unsplash.com/photo-1602752275513-4752557decb3?q=80&w=600&auto=format&fit=crop',
        ratings: 4.4, numReviews: 72, vendor: store._id,
      },
      {
        name: 'Geometric Gold Hexagon Stud Earrings',
        price: 10.99,
        description: 'Modern hexagon-shaped stud earrings in matte gold. Minimalist geometric design, lightweight and versatile.',
        category: 'Earrings',
        stock: 90,
        image: 'https://images.unsplash.com/photo-1590736969955-71cb94801759?q=80&w=600&auto=format&fit=crop',
        ratings: 4.7, numReviews: 155, vendor: store._id,
      },
      {
        name: 'Moon & Star Celestial Drop Earrings',
        price: 15.99,
        description: 'Dainty crescent moon and star dangle earrings with cubic zirconia accents. Perfect for stargazers and dreamers.',
        category: 'Earrings',
        stock: 65,
        image: 'https://images.unsplash.com/photo-1574634534894-89d7576c8259?q=80&w=600&auto=format&fit=crop',
        ratings: 4.9, numReviews: 232, vendor: store._id,
      },
      {
        name: 'Enamel Flower Huggie Hoop Earrings',
        price: 12.49,
        description: 'Tiny huggie hoops with colorful enamel daisy flowers. Trendy, fun and lightweight — great everyday statement piece.',
        category: 'Earrings',
        stock: 55,
        image: 'https://images.unsplash.com/photo-1635767798638-3665a0a107fc?q=80&w=600&auto=format&fit=crop',
        ratings: 4.6, numReviews: 109, vendor: store._id,
      },
      {
        name: 'Oxidised Silver Jhumka Earrings',
        price: 17.99,
        description: 'Classic bell-shaped oxidised silver jhumka earrings with intricate filigree work and pearl drops. Traditional Indian style.',
        category: 'Earrings',
        stock: 40,
        image: 'https://images.unsplash.com/photo-1614091066702-e7c6d4ad50d9?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 203, vendor: store._id,
      },

      // 📿 Necklaces
      {
        name: 'Gold-Plated Minimal Bar Necklace',
        price: 12.99,
        description: 'Delicate 18K gold-plated horizontal bar necklace — perfect for everyday wear. Hypoallergenic and tarnish-resistant. Adjustable 16–18 inch chain.',
        category: 'Necklaces',
        stock: 60,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop',
        ratings: 4.7, numReviews: 134, vendor: store._id,
      },
      {
        name: 'Rhinestone Statement Choker Necklace',
        price: 29.99,
        description: 'Bold rhinestone-encrusted choker that instantly elevates any party look. Rose-gold tone metal, adjustable fit.',
        category: 'Necklaces',
        stock: 20,
        image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=600&auto=format&fit=crop',
        ratings: 4.6, numReviews: 89, vendor: store._id,
      },
      {
        name: 'Layered Satellite Chain Necklace',
        price: 16.99,
        description: 'Elegant multi-strand satellite chain necklace in gold. Delicate beads along the chain add texture and dimension.',
        category: 'Necklaces',
        stock: 50,
        image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop',
        ratings: 4.6, numReviews: 108, vendor: store._id,
      },
      {
        name: 'Raw Amethyst Crystal Pendant Necklace',
        price: 22.50,
        description: 'Natural raw amethyst crystal pendant wrapped in gold-plated copper wire. Each piece is unique — no two are alike.',
        category: 'Necklaces',
        stock: 25,
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 189, vendor: store._id,
      },
      {
        name: 'Initial Letter Gold Necklace',
        price: 19.99,
        description: 'Personalized initial letter pendant necklace in 18K gold-plated brass. All 26 letters available. Great as a gift.',
        category: 'Necklaces',
        stock: 120,
        image: 'https://images.unsplash.com/photo-1596455607563-ad6193f76b17?q=80&w=600&auto=format&fit=crop',
        ratings: 4.9, numReviews: 345, vendor: store._id,
      },
      {
        name: 'Baroque Pearl Drop Pendant Necklace',
        price: 26.99,
        description: 'Natural baroque freshwater pearl drop pendant on a delicate gold-fill chain. Organic, irregular pearl shape for a luxe look.',
        category: 'Necklaces',
        stock: 18,
        image: 'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 147, vendor: store._id,
      },
      {
        name: 'Kundan Meenakari Choker Necklace Set',
        price: 49.99,
        description: 'Stunning handcrafted Kundan choker with matching earrings. Colorful meenakari enamel work on gold-tone base. Bridal & festive wear.',
        category: 'Necklaces',
        stock: 15,
        image: 'https://images.unsplash.com/photo-1601121141461-9d6647bef0a1?q=80&w=600&auto=format&fit=crop',
        ratings: 4.9, numReviews: 287, vendor: store._id,
      },

      // 💍 Rings
      {
        name: 'Rose Quartz Gemstone Silver Ring',
        price: 18.50,
        description: 'Handcrafted sterling silver ring with a natural rose quartz oval stone. Symbol of love and harmony. Available in sizes 5–9.',
        category: 'Rings',
        stock: 30,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 201, vendor: store._id,
      },
      {
        name: 'Vintage Floral Engraved Band Ring',
        price: 14.99,
        description: 'Antique-finish floral engraved band ring in oxidized silver. Bohemian style, perfect for stacking.',
        category: 'Rings',
        stock: 55,
        image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=600&auto=format&fit=crop',
        ratings: 4.6, numReviews: 117, vendor: store._id,
      },
      {
        name: 'Minimalist Gold Midi Ring Set (5pcs)',
        price: 11.99,
        description: 'Set of 5 thin gold-plated midi rings — plain bands, twisted, and hammered textures. Great for a modern stacked look.',
        category: 'Rings',
        stock: 70,
        image: 'https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=600&auto=format&fit=crop',
        ratings: 4.5, numReviews: 88, vendor: store._id,
      },
      {
        name: 'Blue Topaz Cocktail Statement Ring',
        price: 27.99,
        description: 'Bold cocktail ring with a large faceted blue topaz center stone set in rhodium-plated silver. Eye-catching glamour.',
        category: 'Rings',
        stock: 20,
        image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
        ratings: 4.7, numReviews: 94, vendor: store._id,
      },

      // 💫 Bracelets
      {
        name: 'Rose Gold Delicate Chain Bracelet',
        price: 11.49,
        description: 'Slim rose gold chain bracelet with a tiny heart charm. Minimalist style for everyday stacking. Lobster clasp closure.',
        category: 'Bracelets',
        stock: 75,
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop',
        ratings: 4.6, numReviews: 162, vendor: store._id,
      },
      {
        name: 'Lapis Lazuli Beaded Stretch Bracelet',
        price: 14.49,
        description: 'Natural lapis lazuli 8mm beaded bracelet. Stone of wisdom and calm. One-size-fits-most stretch cord.',
        category: 'Bracelets',
        stock: 75,
        image: 'https://images.unsplash.com/photo-1573408301185-9519f94b17a1?q=80&w=600&auto=format&fit=crop',
        ratings: 4.7, numReviews: 163, vendor: store._id,
      },
      {
        name: 'Handwoven Friendship Bracelet Set (3pcs)',
        price: 9.99,
        description: 'Set of 3 colorful hand-braided cotton friendship bracelets with gold-tone beads. Made by artisan weavers.',
        category: 'Bracelets',
        stock: 150,
        image: 'https://images.unsplash.com/photo-1561244517-eca8834e90cf?q=80&w=600&auto=format&fit=crop',
        ratings: 4.5, numReviews: 221, vendor: store._id,
      },
      {
        name: 'Gold Bangle Set – Stackable (6pcs)',
        price: 24.99,
        description: 'Set of 6 thin stackable gold-plated metal bangles in mixed finishes — shiny, brushed and hammered. Timeless style.',
        category: 'Bracelets',
        stock: 60,
        image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 178, vendor: store._id,
      },
      {
        name: 'Antique Gold Temple Bangles (Set of 2)',
        price: 34.99,
        description: 'Traditional South Indian temple jewellery bangles with goddess and lotus motifs. Gold-plated brass, handcrafted.',
        category: 'Bracelets',
        stock: 20,
        image: 'https://images.unsplash.com/photo-1592839902738-2e2f6b1c8e53?q=80&w=600&auto=format&fit=crop',
        ratings: 4.7, numReviews: 134, vendor: store._id,
      },
      {
        name: 'Rajasthani Lac Bangle Set – Red & Gold',
        price: 12.99,
        description: 'Vibrant handpainted lac bangles in traditional red and gold Rajasthani style. Set of 6 bangles, size 2.6.',
        category: 'Bracelets',
        stock: 80,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop',
        ratings: 4.6, numReviews: 119, vendor: store._id,
      },
      {
        name: '"Best Friend" Matching Bracelet Set',
        price: 18.99,
        description: 'Set of 2 matching "half heart" interlocking bracelets — one for you, one for your best friend. Gold & silver tone available.',
        category: 'Bracelets',
        stock: 90,
        image: 'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?q=80&w=600&auto=format&fit=crop',
        ratings: 4.9, numReviews: 398, vendor: store._id,
      },

      // 🎁 Gift Collections
      {
        name: 'Celestial Jewellery Gift Box – 5 Piece Set',
        price: 39.99,
        description: 'Curated moon & star themed gift set: necklace, 2 rings, bracelet, and stud earrings. Packaged in a beautiful velvet gift box.',
        category: 'Gift Collections',
        stock: 30,
        image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?q=80&w=600&auto=format&fit=crop',
        ratings: 4.9, numReviews: 312, vendor: store._id,
      },
      {
        name: 'Birthstone Jewellery Gift Set',
        price: 35.00,
        description: 'Personalized birthstone pendant necklace + matching stud earrings. 12 gemstone options. Comes in a kraft gift box with ribbon.',
        category: 'Gift Collections',
        stock: 50,
        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 267, vendor: store._id,
      },
      {
        name: 'Luxury Velvet Jewellery Organiser Box',
        price: 44.99,
        description: 'Velvet-lined multi-compartment jewellery organiser with mirror lid, ring rolls, necklace hooks and earring grids.',
        category: 'Gift Collections',
        stock: 18,
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?q=80&w=600&auto=format&fit=crop',
        ratings: 4.7, numReviews: 145, vendor: store._id,
      },

      // 💎 Anklets
      {
        name: 'Beaded Silver Anklet with Ghungru Bells',
        price: 10.49,
        description: 'Handcrafted silver-tone beaded anklet with tiny ghungru bells. Adjustable chain, perfect for festive occasions.',
        category: 'Anklets',
        stock: 65,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600&auto=format&fit=crop',
        ratings: 4.6, numReviews: 97, vendor: store._id,
      },

      // 💇 Hair Accessories
      {
        name: 'Pearl & Crystal Bridal Hair Pins (Set of 6)',
        price: 16.99,
        description: 'Elegant set of 6 pearl and crystal embellished hair pins for bridal or formal styling. Gold-tone metal base.',
        category: 'Hair Accessories',
        stock: 45,
        image: 'https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?q=80&w=600&auto=format&fit=crop',
        ratings: 4.8, numReviews: 183, vendor: store._id,
      },
    ];

    // 5. Insert all products fresh
    console.log(`\nInserting ${products.length} products with role-correct images and categories...\n`);
    let added = 0;
    for (const prodData of products) {
      const product = new Product(prodData);
      await product.save();
      console.log(`  ✅ ${product.name}  |  ${product.category}  |  $${product.price}`);
      added++;
    }

    console.log(`\n🎉 Done! ${added} jewellery products seeded for "${store.storeName}"`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedJewellery();
