'use client';

import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import StripeCheckoutForm from '../components/StripeCheckoutForm';
import { createOrder, orderCreateReset } from '../../slices/orderSlice';
import { cartReset } from '../../slices/cartSlice';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { userInfo } = useSelector((state) => state.userLogin);
  const { cartItems } = useSelector((state) => state.cart);
  const { order, success, loading, error } = useSelector((state) => state.orderCreate); // Get order state

  // Shipping Address State
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');

  useEffect(() => {
    if (!userInfo) {
      router.push('/login?redirect=/checkout'); // Redirect to login if not authenticated
    } else if (cartItems.length === 0 && !success) {
      router.push('/cart'); // Redirect to cart if empty
    }

    if (success) {
      router.push(`/order/${order._id}`); // Redirect to order confirmation page
      dispatch(orderCreateReset()); // Reset order state
      dispatch(cartReset()); // Clear the cart
    }
  }, [router, userInfo, cartItems, success, order, dispatch]);

  const placeOrderHandler = (paymentMethodId) => {
    const itemsPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const shippingPrice = itemsPrice > 100 ? 0 : 10; // Example: free shipping over $100
    const taxPrice = 0.15 * itemsPrice; // Example: 15% tax
    const totalPrice = itemsPrice + shippingPrice + taxPrice;

    dispatch(
      createOrder({
        orderItems: cartItems.map((item) => ({
          product: item.product && item.product._id ? item.product._id : item.product,
          name: item.name,
          image: item.image,
          price: item.price,
          qty: item.qty,
        })),
        shippingAddress: { address, city, postalCode, country },
        paymentMethod: 'Stripe',
        paymentResult: { id: paymentMethodId, status: 'succeeded' }, // Mock success for now, actual status from Stripe
        itemsPrice: itemsPrice.toFixed(2),
        shippingPrice: shippingPrice.toFixed(2),
        taxPrice: taxPrice.toFixed(2),
        totalPrice: totalPrice.toFixed(2),
      })
    );
  };

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {loading && <p>Placing Order...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Shipping Address Section */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Shipping Address</h2>
          <form>
            <div className="mb-4">
              <label htmlFor="address" className="block text-gray-700 text-sm font-bold mb-2">
                Address
              </label>
              <input type="text" id="address" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={address} onChange={(e) => setAddress(e.target.value)} required />
            </div>
            <div className="mb-4">
              <label htmlFor="city" className="block text-gray-700 text-sm font-bold mb-2">
                City
              </label>
              <input type="text" id="city" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={city} onChange={(e) => setCity(e.target.value)} required />
            </div>
            <div className="mb-4">
              <label htmlFor="postalCode" className="block text-gray-700 text-sm font-bold mb-2">
                Postal Code
              </label>
              <input type="text" id="postalCode" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
            </div>
            <div className="mb-4">
              <label htmlFor="country" className="block text-gray-700 text-sm font-bold mb-2">
                Country
              </label>
              <input type="text" id="country" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" value={country} onChange={(e) => setCountry(e.target.value)} required />
            </div>
          </form>
        </div>

        {/* Order Summary / Payment Section */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <ul>
              {cartItems.map((item) => (
                <li key={item.product && item.product._id ? item.product._id : item.product} className="flex justify-between items-center py-2 border-b">
                  <span>{item.name} x {item.qty}</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex justify-between font-bold text-lg mt-4">
            <span>Total:</span>
            <span>${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
          </div>

          <h2 className="text-xl font-semibold mb-2 mt-8">Payment Method</h2>
          {/* Stripe Elements Integration */}
          {stripePromise && (
            <Elements stripe={stripePromise}>
              <StripeCheckoutForm onPlaceOrder={placeOrderHandler} />
            </Elements>
          )}
        </div>
      </div>
    </main>
  );
}