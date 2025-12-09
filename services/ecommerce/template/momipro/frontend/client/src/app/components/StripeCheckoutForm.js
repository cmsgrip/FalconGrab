'use client';

import React, { useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
// import { createOrder } from '../../slices/orderSlice'; // Will create this later

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#32325d',
      fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
      fontSmoothing: 'antialiased',
      fontSize: '16px',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#fa755a',
      iconColor: '#fa755a',
    },
  },
};

export default function StripeCheckoutForm({ onPlaceOrder }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useDispatch();
  const router = useRouter();

  // const { userInfo } = useSelector((state) => state.userLogin); // Will use this later

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    setLoading(true);
    setError(null);

    // This is where we will create a PaymentMethod and then use it to confirm payment.
    // For now, we'll just log and call the onPlaceOrder placeholder.
    try {
      const { paymentMethod, error: createPaymentMethodError } = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardElement),
      });

      if (createPaymentMethodError) {
        setError(createPaymentMethodError.message);
        setLoading(false);
        return;
      }

      console.log('PaymentMethod created:', paymentMethod);
      // Now call the parent's onPlaceOrder with the paymentMethodId
      onPlaceOrder(paymentMethod.id);

    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="text-lg font-semibold mb-2">Card Details</h3>
      <div className="mb-4 p-3 border border-gray-300 rounded">
        <CardElement options={CARD_ELEMENT_OPTIONS} />
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <button
        type="submit"
        className="mt-6 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
        disabled={!stripe || loading}
      >
        {loading ? 'Processing...' : 'Place Order'}
      </button>
    </form>
  );
}