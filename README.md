# 🍔 MunchMate — Food Delivery App

A complete full-stack food delivery app with admin panel.

## 📁 Project Structure

```
munchmate/
├── backend/         ← Express.js + MongoDB API
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── seedMenu.js
│   └── .env
└── frontend/
    └── public/
        └── index.html
```

## 🚀 Setup Instructions

### 1. Install MongoDB
Download from: https://www.mongodb.com/try/download/community
- Check "Install MongoDB as a Service" during install

### 2. Install & Run Backend
```bash
cd munchmate/backend
npm install
copy .env.example .env   # Windows
# or use `cp .env.example .env` on macOS/Linux
node seedMenu.js      # Seeds 20 menu items + creates admin user
npm run dev           # Starts server on http://localhost:5000
```

If you need a different MongoDB URI, update `backend/.env` with your own `MONGO_URI` and `JWT_SECRET` values.

### 3. Open App
Visit: **http://localhost:5000**

## 👤 Credentials

| Role  | Email              | Password   |
|-------|--------------------|------------|
| Admin | admin@gmail.com    | admin1234  |
| User  | Register yourself  | Any        |

## ✨ Features

### Customer
- 🔐 Login / Register
- 📍 Location detection (GPS + manual search)
- 🔍 Search & filter by category
- ❤️ Favorites / wishlist
- 🛒 Cart with quantity controls
- 💳 Cash on Delivery + UPI (GPay, PhonePe, Paytm)
- 📦 Order placement + live tracking simulation
- 👤 Edit profile, change password
- 🏠 Saved addresses
- 📋 Order history

### Admin (admin@gmail.com only)
- ➕ Add menu items
- ✏️ Edit menu items
- 🗑️ Delete menu items
- 📊 View all orders
- 🔄 Update order status
- 📈 Dashboard stats

## 🛠️ Tech Stack
- **Frontend**: Vanilla HTML/CSS/JS (single file, no build needed)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT tokens
- **Images**: Unsplash (free, open source)
- **Location**: Nominatim (OpenStreetMap, free)
- **UPI**: Deep links to GPay, PhonePe, Paytm
