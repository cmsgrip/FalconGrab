'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { getCart, removeFromCart, updateCartItemQuantity } from '../../slices/cartSlice';

export default function CartPage() {
  const dispatch = useDispatch();
  const { cartItems, status, error } = useSelector((state) => state.cart);

  const getProductId = (item) => (item.product && item.product._id ? item.product._id : item.product);

  // NOTE: This effect will try to fetch the cart on page load.
  // It will likely fail until user authentication is implemented.
  useEffect(() => {
    // Only attempt to fetch if user is logged in
    // For now, it will fetch, but API will return 401 without auth token
    dispatch(getCart());
  }, [dispatch]);

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const updateQuantityHandler = (id, qty) => {
    dispatch(updateCartItemQuantity({ productId: id, qty }));
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

  let content;

  if (status === 'loading') {
    content = <p>Loading cart...</p>;
  } else if (status === 'succeeded' && cartItems.length === 0) {
    content = <p>Your cart is empty. <Link href="/">Go Shopping</Link></p>;
  } else if (status === 'succeeded' && cartItems.length > 0) {
    content = (
      <div>
        <h1>Shopping Cart</h1>
        <ul>
          {cartItems.map((item) => (
            <li key={getProductId(item)}>
              <Link href={`/products/${getProductId(item)}`}>{item.name}</Link>
              <p>Price: ${item.price}</p>
              <p>Quantity:</p>
              <select
                value={item.qty}
                onChange={(e) => updateQuantityHandler(getProductId(item), Number(e.target.value))}
              >
                {[...Array(10).keys()].map((x) => ( // Max quantity 10 for now
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
              <button onClick={() => removeFromCartHandler(getProductId(item))}>Remove</button>
            </li>
          ))}
        </ul>
        <div>
          <h2>Subtotal ({totalItems} items): ${totalPrice}</h2>
          <Link href="/checkout"><button>Proceed To Checkout</button></Link>
        </div>
      </div>
    );
  } else if (status === 'failed') {
    content = <p>Error loading cart: {error}</p>;
  }

  return (
    <main className="container mx-auto p-4">
      {content}
    </main>
  );
}