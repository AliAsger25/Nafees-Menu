const express = require('express');
const router = express.Router();
const {
  getDishes,
  createDish,
  updateDish,
  deleteDish,
} = require('../controllers/dishController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getDishes).post(protect, createDish);
router.route('/:id').put(protect, updateDish).delete(protect, deleteDish);

module.exports = router;
