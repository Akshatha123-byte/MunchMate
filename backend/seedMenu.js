require('dotenv').config();
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const User = require('./models/User');

const menuItems = [
  // Burgers
  { name: 'Classic Smash Burger', description: 'Double smashed beef patty, American cheese, pickles, onion, special sauce on brioche bun', price: 229, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600', rating: 4.8, prepTime: '15-20 min', isVeg: false, isBestseller: true, tags: ['beef', 'cheese', 'popular'] },
  { name: 'Crispy Chicken Burger', description: 'Crispy fried chicken, coleslaw, jalapeños, honey mustard on toasted bun', price: 199, category: 'Burgers', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600', rating: 4.6, prepTime: '15-20 min', isVeg: false, isBestseller: true, tags: ['chicken', 'crispy'] },
  { name: 'Veggie Supreme Burger', description: 'Black bean patty, avocado, roasted peppers, lettuce, tomato, vegan mayo', price: 179, category: 'Burgers', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600', rating: 4.3, prepTime: '12-18 min', isVeg: true, tags: ['veg', 'healthy'] },

  // Pizza
  { name: 'Margherita Pizza', description: 'San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil', price: 299, category: 'Pizza', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600', rating: 4.7, prepTime: '20-25 min', isVeg: true, isBestseller: true, tags: ['veg', 'classic', 'cheese'] },
  { name: 'Pepperoni Feast', description: 'Double pepperoni, mozzarella, tomato sauce, oregano on hand-tossed crust', price: 349, category: 'Pizza', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600', rating: 4.8, prepTime: '20-25 min', isVeg: false, isBestseller: true, tags: ['pepperoni', 'popular'] },
  { name: 'BBQ Chicken Pizza', description: 'Grilled chicken, BBQ sauce, red onion, cilantro, mozzarella', price: 329, category: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600', rating: 4.5, prepTime: '20-25 min', isVeg: false, tags: ['chicken', 'bbq'] },
  { name: 'Paneer Tikka Pizza', description: 'Spiced paneer tikka, bell peppers, onion, mozzarella, tandoori sauce', price: 319, category: 'Pizza', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600', rating: 4.6, prepTime: '20-25 min', isVeg: true, tags: ['veg', 'indian', 'paneer'] },

  // Biryani
  { name: 'Hyderabadi Chicken Biryani', description: 'Basmati rice slow-cooked with tender chicken, dum-style, with raita & salan', price: 249, category: 'Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600', rating: 4.9, prepTime: '30-40 min', isVeg: false, isBestseller: true, tags: ['chicken', 'rice', 'spicy'] },
  { name: 'Veg Dum Biryani', description: 'Basmati rice with seasonal vegetables, mint, saffron, dry fruits', price: 199, category: 'Biryani', image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=600', rating: 4.5, prepTime: '30-40 min', isVeg: true, tags: ['veg', 'rice'] },
  { name: 'Mutton Biryani', description: 'Slow-cooked mutton with aromatic spices, basmati rice, caramelized onions', price: 319, category: 'Biryani', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600', rating: 4.7, prepTime: '35-45 min', isVeg: false, tags: ['mutton', 'rich'] },

  // Pasta
  { name: 'Spaghetti Carbonara', description: 'Spaghetti with creamy egg sauce, pancetta, parmesan, black pepper', price: 269, category: 'Pasta', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600', rating: 4.6, prepTime: '15-20 min', isVeg: false, tags: ['italian', 'creamy'] },
  { name: 'Penne Arrabbiata', description: 'Penne in spicy tomato sauce with garlic, red chili, fresh basil', price: 229, category: 'Pasta', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600', rating: 4.4, prepTime: '15-20 min', isVeg: true, tags: ['veg', 'spicy', 'italian'] },

  // Indian
  { name: 'Butter Chicken', description: 'Tender chicken in rich tomato-butter gravy, served with naan', price: 279, category: 'Indian', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600', rating: 4.8, prepTime: '20-30 min', isVeg: false, isBestseller: true, tags: ['chicken', 'curry', 'popular'] },
  { name: 'Paneer Butter Masala', description: 'Cottage cheese in creamy tomato-butter gravy, a vegetarian classic', price: 249, category: 'Indian', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d6?w=600', rating: 4.7, prepTime: '20-30 min', isVeg: true, isBestseller: true, tags: ['veg', 'paneer', 'curry'] },
  { name: 'Dal Makhani', description: 'Black lentils slow-cooked overnight with butter, cream, tomatoes', price: 199, category: 'Indian', image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=600', rating: 4.6, prepTime: '20-25 min', isVeg: true, tags: ['veg', 'lentils', 'healthy'] },

  // Sides & Drinks
  { name: 'Loaded Cheese Fries', description: 'Crispy fries loaded with cheddar cheese sauce, jalapeños, sour cream', price: 149, category: 'Sides', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600', rating: 4.5, prepTime: '10-15 min', isVeg: true, tags: ['snack', 'cheese'] },
  { name: 'Garlic Bread', description: 'Toasted baguette with herb garlic butter and mozzarella', price: 99, category: 'Sides', image: 'https://images.unsplash.com/photo-1619531040576-f9416740661e?w=600', rating: 4.3, prepTime: '8-12 min', isVeg: true, tags: ['bread', 'veg'] },
  { name: 'Mango Lassi', description: 'Chilled yogurt drink with fresh Alphonso mango pulp and cardamom', price: 89, category: 'Drinks', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600', rating: 4.7, prepTime: '5 min', isVeg: true, tags: ['drink', 'veg', 'cold'] },
  { name: 'Cold Coffee', description: 'Chilled espresso blended with milk and vanilla ice cream', price: 119, category: 'Drinks', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600', rating: 4.5, prepTime: '5 min', isVeg: true, tags: ['drink', 'coffee'] },

  // Desserts
  { name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten center, served with vanilla ice cream', price: 159, category: 'Desserts', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600', rating: 4.8, prepTime: '15-20 min', isVeg: true, tags: ['sweet', 'chocolate'] },
  { name: 'Gulab Jamun', description: 'Soft milk-solid dumplings soaked in rose-flavored sugar syrup (4 pcs)', price: 99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1666959671793-8ea9de704283?w=600', rating: 4.6, prepTime: '10-15 min', isVeg: true, tags: ['sweet', 'indian'] }
];

async function seed() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/munchmate';
  if (!process.env.MONGO_URI) {
    console.warn('MONGO_URI not set, using fallback local MongoDB URI.');
  }
  await mongoose.connect(mongoUri);
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(menuItems);
  console.log(`✅ Seeded ${menuItems.length} menu items`);

  // Create admin user if doesn't exist
  const adminExists = await User.findOne({ email: 'admin@gmail.com' });
  if (!adminExists) {
    await User.create({ name: 'Admin', email: 'admin@gmail.com', password: 'admin1234', isAdmin: true });
    console.log('✅ Admin user created: admin@gmail.com / admin1234');
  }

  mongoose.disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });
