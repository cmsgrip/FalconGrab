const express = require('express');
const {
  getCartItems,
  addItemToCart,
  removeItemFromCart,
  updateCartItemQuantity,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, getCartItems)
  .post(protect, addItemToCart);

router.route('/:id')
  .delete(protect, removeItemFromCart)
  .put(protect, updateCartItemQuantity);

module.exports = router;