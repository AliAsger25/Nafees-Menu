require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('../models/Category');
const Dish = require('../models/Dish');
const User = require('../models/User');

const categories = [
  { name: 'Mukhtalif Rotian', order: 10 },
  { name: 'Vegetables (Chinese)', order: 20 },
  { name: 'Chicken (Chinese)', order: 30 },
  { name: 'Rice / Noodles', order: 40 },
  { name: 'Dessert', order: 50 },
  { name: 'Fish (Bone Less)', order: 60 },
  { name: 'Mutton', order: 70 },
  { name: 'Vegetables', order: 80 },
  { name: 'Mehamaan Nawazi', order: 90 },
  { name: 'Friday to Sunday Special', order: 100 },
  { name: 'Murgh / Chicken (Tandoor)', order: 110 },
  { name: 'Mutton (Tandoor)', order: 120 },
  { name: 'Soup', order: 130 },
  { name: 'Chicken', order: 140 },
  { name: 'Rice / Biryani', order: 150 },
];

const dishes = [
  // Mukhtalif Rotian
  { name: 'Tandoori Roti', price: '25', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Roomali Roti', price: '30', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Baked butter Naan', price: '50', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Tawa Roti', price: '20', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Tandoori Lachcha Paratha', price: '60', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Butter Naan', price: '50', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Aloo Kulcha', price: '80', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Paneer Kulcha', price: '120', categoryName: 'Mukhtalif Rotian', isVeg: true },
  { name: 'Keema Kulcha', price: '170', categoryName: 'Mukhtalif Rotian', isVeg: false },
  { name: 'Butter Farmaish Roti', price: '70', categoryName: 'Mukhtalif Rotian', isVeg: true },

  // Vegetables (Chinese)
  { name: 'Chilli Paneer', price: '250', categoryName: 'Vegetables (Chinese)', isVeg: true },
  { name: 'Crispy Paneer', price: '250', categoryName: 'Vegetables (Chinese)', isVeg: true },
  { name: 'Crispy Corn', price: '160', categoryName: 'Vegetables (Chinese)', isVeg: true },
  { name: 'Veg Manchurian', price: '220', categoryName: 'Vegetables (Chinese)', isVeg: true },
  { name: 'Veg Spring Roll', price: '250', categoryName: 'Vegetables (Chinese)', isVeg: true },
  { name: 'Veg Kothe', price: '220', categoryName: 'Vegetables (Chinese)', isVeg: true },

  // Chicken (Chinese)
  { name: 'Chilli Chicken', price: '265', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Chicken Manchurian', price: '265', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Chicken Spring Roll', price: '265', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Crispy Chicken with Crackling Spinach', price: '265', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Fish Chilli', price: '265', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Chicken Lollypop', price: '250', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Chicken Black Pepper', price: '265', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Fish Butter Pepper', price: '270', categoryName: 'Chicken (Chinese)', isVeg: false },
  { name: 'Chicken Fry (8 Pcs.)', price: '230', categoryName: 'Chicken (Chinese)', isVeg: false },

  // Rice / Noodles
  { name: 'Veg. Fried Rice', price: '200', categoryName: 'Rice / Noodles', isVeg: true },
  { name: 'Veg. Hakka Noodles', price: '200', categoryName: 'Rice / Noodles', isVeg: true },
  { name: 'Chicken Fried Rice', price: '240', categoryName: 'Rice / Noodles', isVeg: false },
  { name: 'Chicken Hakka Noodles', price: '240', categoryName: 'Rice / Noodles', isVeg: false },
  { name: 'Crispy Chicken Noodles', price: '240', categoryName: 'Rice / Noodles', isVeg: false },
  { name: 'Schezwan Veg. Fried Rice', price: '200', categoryName: 'Rice / Noodles', isVeg: true },
  { name: 'Schezwan Chicken Fried Rice', price: '240', categoryName: 'Rice / Noodles', isVeg: false },
  { name: 'Eggs Fried Rice', price: '200', categoryName: 'Rice / Noodles', isVeg: false },

  // Dessert
  { name: "Flavours Faluda's", price: '160', categoryName: 'Dessert', isVeg: true },
  { name: 'Sitafal Cream', price: '100', categoryName: 'Dessert', isVeg: true },
  { name: 'Shahi Tukda', price: '150', categoryName: 'Dessert', isVeg: true },
  { name: 'Sikora Kesari Phirni', price: '100', categoryName: 'Dessert', isVeg: true },
  { name: 'Gulab Jamun', price: '100', categoryName: 'Dessert', isVeg: true },
  { name: 'Gulab Jamun with Rabdi', price: '100', categoryName: 'Dessert', isVeg: true },
  { name: 'Fruit Cream', price: '100', categoryName: 'Dessert', isVeg: true },
  { name: 'Lassi (Sweet Salted)', price: '80', categoryName: 'Dessert', isVeg: true },
  { name: 'Fruit Salad', price: '80', categoryName: 'Dessert', isVeg: true },

  // Mutton
  { name: 'Nawabi Nali Korma', price: '200 / 300', categoryName: 'Mutton', isVeg: false, isBestSeller: true },
  { name: 'Bhuna Gosht (Special)', price: '200 / 300', categoryName: 'Mutton', isVeg: false },
  { name: 'Mutton Akbari', price: '300', categoryName: 'Mutton', isVeg: false },
  { name: 'Mutton Nihari', price: '300', categoryName: 'Mutton', isVeg: false, isBestSeller: true },

  // Rice / Biryani
  { name: 'Biryani-E-Nafees (Chicken/Mutton)', price: '180 / 280', categoryName: 'Rice / Biryani', isVeg: false, isBestSeller: true },
  { name: 'Fish Biryani', price: '200 / 350', categoryName: 'Rice / Biryani', isVeg: false },
  { name: 'Chicken Tikka Biryani', price: '190 / 290', categoryName: 'Rice / Biryani', isVeg: false },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/nafees_menu');

    // Clear existing data
    await Category.deleteMany();
    await Dish.deleteMany();
    await User.deleteMany();

    // Create admin user
    await User.create({
      username: 'admin',
      password: 'admin123', // Change this in production
    });
    console.log('Admin user created');

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log('Categories seeded');

    // Create dishes
    const dishData = dishes.map(dish => {
      const category = createdCategories.find(cat => cat.name === dish.categoryName);
      return {
        ...dish,
        category: category._id,
      };
    });

    await Dish.insertMany(dishData);
    console.log('Dishes seeded');

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
