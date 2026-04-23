const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');
const Dish = require('./models/Dish');
const User = require('./models/User');

dotenv.config({ path: './backend/.env' });

const categories = [
  { name: 'Shahi Tandoor Se', order: 1 },
  { name: 'Dawat-e-Najasat', order: 2 },
  { name: 'Pasand Apni-Apni', order: 3 },
  { name: 'Aab-e-Shah', order: 4 },
];

const dishes = [
  // Shahi Tandoor Se - Chicken
  { name: 'Murgh Tandoori', price: '280/520', category: 'Shahi Tandoor Se', description: 'Classic roasted chicken marinated in yogurt and spices.', isSpicy: true },
  { name: 'Murgh Parinda Kebab', price: '250/460', category: 'Shahi Tandoor Se', description: 'Boneless chicken kebabs with a unique spice blend.' },
  { name: 'Murgh Reshmi Kebab', price: '460', category: 'Shahi Tandoor Se', description: 'Silky smooth boneless chicken kebabs.' },
  { name: 'Murgh Gulmohar Kebab', price: '460', category: 'Shahi Tandoor Se', description: 'Elegant and flavorful chicken kebabs.' },
  { name: 'Murgh Pudina Kebab', price: '460', category: 'Shahi Tandoor Se', description: 'Refreshing mint-infused chicken kebabs.', isSpicy: true },
  { name: 'Chicken Malai Tikka', price: '340', category: 'Shahi Tandoor Se', description: 'Creamy and mild boneless chicken tikka.' },
  { name: 'Murgh Zafrani Tikka', price: '460', category: 'Shahi Tandoor Se', description: 'Saffron-flavored aromatic chicken tikka.' },
  { name: 'Afghani Tangadi Kebab', price: '470', category: 'Shahi Tandoor Se', description: 'Creamy Afghani style chicken drumsticks.' },
  { name: 'Chicken Kalmi Kebab', price: '490', category: 'Shahi Tandoor Se', description: 'Spiced and roasted chicken legs.' },
  { name: 'Steam Chicken', price: '340', category: 'Shahi Tandoor Se', description: 'Healthy and tender steamed chicken.' },
  { name: 'Murgh Seekh Kebab', price: '290', category: 'Shahi Tandoor Se', description: 'Minced chicken skewers.', isSpicy: true },
  { name: 'Murgh Gulmohar Tangdi', price: '190', category: 'Shahi Tandoor Se', description: 'Specialty flavored chicken drumstick.' },
  { name: 'Chicken Tangdi Kebab', price: '460', category: 'Shahi Tandoor Se', description: 'Roasted chicken drumsticks.' },
  { name: 'Nargisi Tangadi Kebab', price: '460', category: 'Shahi Tandoor Se', description: 'Stuffed and spiced chicken drumsticks.' },
  { name: 'Chicken Banjara Kebab', price: '460', category: 'Shahi Tandoor Se', description: 'Spicy and rustic chicken kebabs.', isSpicy: true },
  { name: 'Chicken Afghani', price: '280/520', category: 'Shahi Tandoor Se', description: 'Rich and creamy Afghani roasted chicken.' },
  { name: 'Murgh Musallam', price: '650', category: 'Shahi Tandoor Se', description: 'Whole chicken cooked in a rich Mughlai gravy.', isBestSeller: true },
  { name: 'Murgh - Shahi Platter', price: '1300', category: 'Shahi Tandoor Se', description: 'Assorted chicken kebabs (20 Pcs).', isBestSeller: true },

  // Shahi Tandoor Se - Mutton & Fish
  { name: 'Mutton Seekh Kebab', price: '320', category: 'Shahi Tandoor Se', description: 'Succulent minced mutton skewers.', isSpicy: true },
  { name: 'Mutton Barra Kebab', price: '580', category: 'Shahi Tandoor Se', description: 'Juicy mutton ribs marinated and grilled.' },
  { name: 'Mutton Shaami Kebab', price: '440', category: 'Shahi Tandoor Se', description: 'Soft and melt-in-mouth mutton patties.' },
  { name: 'Raan Nawabi', price: '2400', category: 'Shahi Tandoor Se', description: 'Whole leg of lamb cooked to perfection (For 4 members).', isBestSeller: true },
  { name: 'Matchlee Masala Kebab', price: '520', category: 'Shahi Tandoor Se', description: 'Spiced fish kebabs.' },
  { name: 'Fish Tikka', price: '520', category: 'Shahi Tandoor Se', description: 'Grilled fish chunks.' },
  { name: 'Green Fish Fry', price: '480', category: 'Shahi Tandoor Se', description: 'Fish fried with green herbs.' },
  { name: 'Fish Fry Crispy', price: '520', category: 'Shahi Tandoor Se', description: 'Deep fried crispy fish chunks.' },
  { name: 'Kasoori Fish Fry', price: '520', category: 'Shahi Tandoor Se', description: 'Fish fry with dried fenugreek leaves.' },
  { name: 'Fish Pakoda', price: '460', category: 'Shahi Tandoor Se', description: 'Battered and fried fish fritters.' },

  // Dawat-e-Najasat (Main Course)
  { name: 'Murgh Korma', price: '270/420', category: 'Dawat-e-Najasat', description: 'Classic chicken korma in a rich gravy.' },
  { name: 'Murgh Awadhi Korma', price: '270/420', category: 'Dawat-e-Najasat', description: 'Aromatic Lucknowi style chicken korma.' },
  { name: 'Chicken Nihari', price: '450', category: 'Dawat-e-Najasat', description: 'Slow-cooked chicken stew.' },
  { name: 'Green Masala Chicken', price: '450', category: 'Dawat-e-Najasat', description: 'Chicken cooked in a vibrant green spice paste.' },
  { name: 'Chicken Lajawab', price: '450', category: 'Dawat-e-Najasat', description: 'Extraordinary chicken curry.' },
  { name: 'Murgh Mumtaz', price: '420', category: 'Dawat-e-Najasat', description: 'Rich and royal chicken curry.' },
  { name: 'Murgh Zaykedar', price: '420', category: 'Dawat-e-Najasat', description: 'Flavorful chicken preparation.' },
  { name: 'Chicken Bhuna', price: '420', category: 'Dawat-e-Najasat', description: 'Chicken slow-cooked with spices till dry.' },
  { name: 'Chicken Akbari', price: '430', category: 'Dawat-e-Najasat', description: 'Imperial style chicken curry.' },
  { name: 'Chicken Angara', price: '420', category: 'Dawat-e-Najasat', description: 'Smoky and spicy chicken curry.', isSpicy: true },
  { name: 'Kadai Chicken', price: '420', category: 'Dawat-e-Najasat', description: 'Chicken cooked with bell peppers in a kadai.' },
  { name: 'Murgh Janebahar', price: '450', category: 'Dawat-e-Najasat', description: 'Aromatic and colorful chicken dish.' },
  { name: 'Murgh Tikka Lababdar', price: '420', category: 'Dawat-e-Najasat', description: 'Grilled chicken in a luscious gravy.' },
  { name: 'Chicken Tikka Masala', price: '430', category: 'Dawat-e-Najasat', description: 'World-famous grilled chicken in spiced gravy.' },
  { name: 'Anday Ka Salan', price: '320', category: 'Dawat-e-Najasat', description: 'Spiced egg curry.' },
  { name: 'Nawabi Nali Korma', price: '300/480', category: 'Dawat-e-Najasat', description: 'Royal mutton shank korma.', isBestSeller: true },
  { name: 'Bhuna Gosht (Special)', price: '480', category: 'Dawat-e-Najasat', description: 'Slow-cooked mutton with intense spices.' },
  { name: 'Mutton Rara', price: '500', category: 'Dawat-e-Najasat', description: 'Mutton pieces cooked with minced mutton.', isSpicy: true },
  { name: 'Mutton Akbari', price: '480', category: 'Dawat-e-Najasat', description: 'Imperial mutton curry.' },
  { name: 'Mutton Nihari', price: '480', category: 'Dawat-e-Najasat', description: 'Traditional slow-cooked mutton stew.' },
  { name: 'Gosht Taka-Tak', price: '500', category: 'Dawat-e-Najasat', description: 'Stir-fried boneless mutton pieces.' },
  { name: 'Mutton Angara', price: '480', category: 'Dawat-e-Najasat', description: 'Smoky mutton curry.', isSpicy: true },
  { name: 'Kadai Mutton', price: '480', category: 'Dawat-e-Najasat', description: 'Mutton cooked in a kadai with whole spices.' },
  { name: 'Keema', price: '370', category: 'Dawat-e-Najasat', description: 'Spiced minced mutton.' },
  { name: 'Keema Kaleji', price: '400', category: 'Dawat-e-Najasat', description: 'Minced mutton with liver.' },
  { name: 'Gurda Kaleji Masala', price: '400', category: 'Dawat-e-Najasat', description: 'Kidney and liver cooked in spices.' },
  { name: 'Shorbedar Paye', price: '300/480', category: 'Dawat-e-Najasat', description: 'Traditional mutton trotters soup.' },
  { name: 'Brain Masala', price: '350', category: 'Dawat-e-Najasat', description: 'Spiced brain masala.' },
  { name: 'Chaap Masaledar', price: '550', category: 'Dawat-e-Najasat', description: 'Spiced mutton chops.' },
  { name: 'Fish Korma', price: '420', category: 'Dawat-e-Najasat', description: 'Fish chunks in a rich gravy.' },
  { name: 'Fish Nawabi', price: '470', category: 'Dawat-e-Najasat', description: 'Royal style fish curry.' },

  // Pasand Apni-Apni (Desserts)
  { name: 'Shahi Rabdi', price: '180', category: 'Pasand Apni-Apni', description: 'Rich reduced milk dessert.', isVeg: true },
  { name: 'Sitafal Cream', price: '170', category: 'Pasand Apni-Apni', description: 'Custard apple with fresh cream.', isVeg: true },
  { name: 'Shahi Tukda', price: '240', category: 'Pasand Apni-Apni', description: 'Royal bread pudding with saffron milk.', isVeg: true },
  { name: 'Sikora Kesari Phirni', price: '170', category: 'Pasand Apni-Apni', description: 'Traditional ground rice pudding in clay pot.', isVeg: true },
  { name: 'Gulab Jamun (2 Pcs)', price: '150', category: 'Pasand Apni-Apni', description: 'Soft milk solids dumplings in sugar syrup.', isVeg: true },
  { name: 'Gulab Jamun with Ice Cream (1 Pc)', price: '160', category: 'Pasand Apni-Apni', description: 'Hot gulab jamun with cold vanilla ice cream.', isVeg: true },
  { name: 'Gulab with Rabadi (1 Pc)', price: '170', category: 'Pasand Apni-Apni', description: 'Gulab jamun topped with rich rabdi.', isVeg: true },
  { name: 'Fruit Cream', price: '160', category: 'Pasand Apni-Apni', description: 'Fresh fruits mixed with sweetened cream.', isVeg: true },
  { name: 'Fruit Salad', price: '150', category: 'Pasand Apni-Apni', description: 'Assorted fresh fruit chunks.', isVeg: true },
  { name: 'Fruit Salad with Ice Cream', price: '170', category: 'Pasand Apni-Apni', description: 'Fresh fruit salad with a scoop of ice cream.', isVeg: true },
  { name: 'Kashmir Fruit Salad', price: '170', category: 'Pasand Apni-Apni', description: 'Special fruit salad with nuts.', isVeg: true },
  { name: 'Lassi (Sweet/Salted)', price: '150', category: 'Pasand Apni-Apni', description: 'Refreshing yogurt-based drink.', isVeg: true },
  { name: 'Choice of Ice Cream', price: '110/120', category: 'Pasand Apni-Apni', description: 'Vanilla, Strawberry, Butter Scotch, Pista, Chocolate, Mango.', isVeg: true },
  { name: 'Sizzling Brownie with Ice Cream', price: '250', category: 'Pasand Apni-Apni', description: 'Hot brownie on a sizzler plate with ice cream and chocolate sauce.', isBestSeller: true, isVeg: true },

  // Aab-e-Shah (Drinks)
  { name: 'Aerated Drinks', price: '20', category: 'Aab-e-Shah', description: 'Assorted soft drinks (250ml).', isVeg: true },
  { name: 'Mineral Water', price: '20', category: 'Aab-e-Shah', description: 'Bottled drinking water.', isVeg: true },
  { name: 'Cold Coffee with Ice Cream', price: '180', category: 'Aab-e-Shah', description: 'Chilled coffee with a scoop of ice cream.', isVeg: true },
  { name: 'Milk Shakes with Ice Cream', price: '180', category: 'Aab-e-Shah', description: 'Assorted milkshakes with ice cream.', isVeg: true },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Category.deleteMany({});
    await Dish.deleteMany({});
    await User.deleteMany({});

    // Create Admin User
    await User.create({
      username: 'admin',
      password: 'admin123',
    });
    console.log('Admin user created (admin / admin123)');

    // Create Categories
    const createdCategories = await Category.insertMany(categories);
    console.log('Categories seeded!');

    // Create Dishes with Category IDs
    const dishesWithIds = dishes.map((dish) => {
      const category = createdCategories.find((cat) => cat.name === dish.category);
      return { ...dish, category: category._id };
    });

    await Dish.insertMany(dishesWithIds);
    console.log('Dishes seeded!');

    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
