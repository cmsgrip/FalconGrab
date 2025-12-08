const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const asyncHandler = require('express-async-handler');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
  '/payment',
  protect,
  asyncHandler(async (req, res) => {
    const { amount, currency, paymentMethodId } = req.body;

    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency,
        payment_method: paymentMethodId,
        confirm: true,
      });

      res.status(200).json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  })
);

module.exports = router;