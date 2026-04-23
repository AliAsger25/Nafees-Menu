const Dish = require('../models/Dish');

// @desc    Get all dishes
// @route   GET /api/dishes
// @access  Public
const getDishes = async (req, res) => {
  const dishes = await Dish.find({}).populate('category');
  res.json(dishes);
};

// @desc    Create a dish
// @route   POST /api/dishes
// @access  Private
const createDish = async (req, res) => {
  const { name, price, description, image, category, isVeg, isSpicy, isBestSeller } = req.body;

  const dish = await Dish.create({
    name,
    price,
    description,
    image,
    category,
    isVeg,
    isSpicy,
    isBestSeller,
  });

  res.status(201).json(dish);
};

// @desc    Update a dish
// @route   PUT /api/dishes/:id
// @access  Private
const updateDish = async (req, res) => {
  const { name, price, description, image, category, isVeg, isSpicy, isBestSeller, available } = req.body;

  const dish = await Dish.findById(req.params.id);

  if (dish) {
    dish.name = name || dish.name;
    dish.price = price || dish.price;
    dish.description = description !== undefined ? description : dish.description;
    dish.image = image !== undefined ? image : dish.image;
    dish.category = category || dish.category;
    dish.isVeg = isVeg !== undefined ? isVeg : dish.isVeg;
    dish.isSpicy = isSpicy !== undefined ? isSpicy : dish.isSpicy;
    dish.isBestSeller = isBestSeller !== undefined ? isBestSeller : dish.isBestSeller;
    dish.available = available !== undefined ? available : dish.available;

    const updatedDish = await dish.save();
    res.json(updatedDish);
  } else {
    res.status(404).json({ message: 'Dish not found' });
  }
};

// @desc    Delete a dish
// @route   DELETE /api/dishes/:id
// @access  Private
const deleteDish = async (req, res) => {
  const dish = await Dish.findById(req.params.id);

  if (dish) {
    await dish.deleteOne();
    res.json({ message: 'Dish removed' });
  } else {
    res.status(404).json({ message: 'Dish not found' });
  }
};

module.exports = {
  getDishes,
  createDish,
  updateDish,
  deleteDish,
};
