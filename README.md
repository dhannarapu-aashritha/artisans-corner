# Artisan's Corner - Multi-Vendor E-Commerce Platform

Artisan's Corner is a full-stack MERN application that allows artisans and crafters to set up their own digital storefronts, list products, and sell them directly to customers securely. It features a full checkout flow, secure payments, and a verified review system.

## 🌟 Key Features

1. **User Roles**: Buyer, Vendor, and Admin roles.
2. **Vendor Dashboard**: Dedicated protected dashboard where artisans can create their store profile, upload products with images (via Cloudinary), and track their analytics (Sales History & Total Earnings).
3. **Shopping Cart & Checkout**: Robust cart state management (using localStorage sync) and secure Stripe Payment Gateway integration to process credit cards.
4. **Commissions Engine**: The platform calculates a 5% Platform Fee, logging the 95% Vendor Payout for every item sold.
5. **Verified Reviews**: Only customers who have actually purchased and paid for a product can leave a 1-5 star rating and comment on it.

---

## 🛠️ Technology Stack

- **Frontend**: React.js, React Router, Vite, Tailwind CSS, Recharts, Stripe Elements
- **Backend**: Node.js, Express.js, Mongoose, Multer, Cloudinary, Stripe SDK
- **Database**: MongoDB (Atlas)
- **Authentication**: JWT (JSON Web Tokens) with bcrypt password hashing

---

## 📊 Database Schema Diagram

```mermaid
erDiagram
    USER {
        ObjectId _id
        String name
        String email
        String password
        String role "Admin | Vendor | Customer"
    }

    VENDOR {
        ObjectId _id
        ObjectId user "References USER"
        String storeName
        String description
    }

    PRODUCT {
        ObjectId _id
        ObjectId vendor "References VENDOR"
        String name
        Number price
        String description
        String category
        Number stock
        String image "Cloudinary URL"
        Number numReviews
        Number ratings
    }

    REVIEW {
        ObjectId _id
        ObjectId user "References USER"
        ObjectId product "References PRODUCT"
        String name
        Number rating
        String comment
    }

    ORDER {
        ObjectId _id
        ObjectId user "References USER"
        Array orderItems "Array of Product details"
        Object shippingAddress
        Number totalPrice
        Number platformFee "5%"
        Number vendorPayout "95%"
        Boolean isPaid
        Date paidAt
    }

    USER ||--o| VENDOR : creates
    VENDOR ||--o{ PRODUCT : owns
    USER ||--o{ REVIEW : writes
    PRODUCT ||--o{ REVIEW : has
    USER ||--o{ ORDER : places
```

---

## 🚀 Getting Started

To run this application locally:

### 1. Environment Variables
Create a `.env` file in the `server` directory and add your credentials:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### 2. Install Dependencies
```bash
# In the server directory
npm install

# In the client directory
npm install
```

### 3. Run the Servers
```bash
# Terminal 1: Run the backend
cd server
npm run dev

# Terminal 2: Run the frontend
cd client
npm run dev
```

---

## 🔑 Demo Credentials

To test the different roles of the marketplace without registering new accounts, use the following:

**Demo Buyer (Customer)**
- Email: `buyer@demo.com`
- Password: `123456`

**Demo Seller (Vendor)**
- Email: `seller@demo.com`
- Password: `123456`

*(Note: You will need to create these users through the registration page locally first, ensuring you select the correct account type drop-down!)*
