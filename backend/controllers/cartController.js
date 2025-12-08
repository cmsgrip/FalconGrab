const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
const getCartItems = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('cartItems.product', 'name image price');

  if (cart) {
    res.json(cart);
  } else {
    res.json({ cartItems: [] }); // Return an empty cart if not found
  }
});

// @desc    Add item to cart or update quantity
// @route   POST /api/cart
// @access  Private
const addItemToCart = asyncHandler(async (req, res) => {
  const { productId, qty } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    // Cart exists for user
    const itemIndex = cart.cartItems.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex > -1) {
      // Product exists in the cart, update the quantity
      let productItem = cart.cartItems[itemIndex];
      productItem.qty = qty;
      cart.cartItems[itemIndex] = productItem;
    } else {
      // Product does not exist in cart, add new item
      cart.cartItems.push({
        product: productId,
        name: product.name,
        image: product.image,
        price: product.price,
        qty,
      });
    }
    cart = await cart.save();
    await cart.populate('cartItems.product', 'name image price');
    res.status(200).json(cart);
  } else {
    // No cart for user, create a new one
    const newCart = await Cart.create({
      user: req.user._id,
      cartItems: [
        {
          product: productId,
          name: product.name,
          image: product.image,
          price: product.price,
          qty,
        },
      ],
    });
    await newCart.populate('cartItems.product', 'name image price');
    res.status(201).json(newCart);
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeItemFromCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    cart.cartItems = cart.cartItems.filter(
      (item) => item.product.toString() !== req.params.id
    );
    cart = await cart.save();
    await cart.populate('cartItems.product', 'name image price');
    res.json(cart);
  } else {
    res.status(404);
    throw new Error('Cart not found');
  }
});

// @desc    Update item quantity in cart
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItemQuantity = asyncHandler(async (req, res) => {
  const { qty } = req.body;

  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    const itemIndex = cart.cartItems.findIndex(
      (item) => item.product.toString() === req.params.id
    );

    if (itemIndex > -1) {
      let productItem = cart.cartItems[itemIndex];
      productItem.qty = qty;
      cart.cartItems[itemIndex] = productItem;
      cart = await cart.save();
      await cart.populate('cartItems.product', 'name image price');
      res.json(cart);
    } else {
      res.status(404);
      throw new Error('Product not found in cart');
    }
  } else {
    res.status(404);
    throw new Error('Cart not found');
  }
});


module.exports = {
  getCartItems,
  addItemToCart,
  removeItemFromCart,
  updateCartItemQuantity,
};