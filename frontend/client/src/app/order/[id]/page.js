'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderDetails, payOrder, orderPayReset } from '../../../slices/orderSlice'; // Import payOrder and orderPayReset

export default function OrderDetailsPage() {
  const params = useParams();
  const { id: orderId } = params;

  const dispatch = useDispatch();

  const { orderDetails: order, loading, error, loadingPay, successPay, errorPay } = useSelector((state) => state.orderCreate);

  useEffect(() => {
    if (!order || order._id !== orderId || successPay) {
      dispatch(orderPayReset()); // Reset pay status before fetching
      dispatch(fetchOrderDetails(orderId));
    }
  }, [dispatch, orderId, order, successPay]);

  const successPaymentHandler = (paymentResult) => {
    console.log('Payment Result:', paymentResult); // Simulated payment result
    dispatch(payOrder({ orderId, paymentResult }));
  };

  let content;

  if (loading) {
    content = <p>Loading order details...</p>;
  } else if (error) {
    content = <p className="text-red-500">Error: {error}</p>;
  } else if (order) {
    content = (
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-4">
        <h1 className="text-2xl font-bold mb-4">Order {order._id}</h1>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Shipping</h2>
          <p>
            <strong>Name:</strong> {order.user.name}
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a href={`mailto:${order.user.email}`} className="text-blue-500">
              {order.user.email}
            </a>
          </p>
          <p>
            <strong>Address:</strong>
            {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
          </p>
          {order.isDelivered ? (
            <div className="bg-green-100 text-green-800 p-2 rounded mt-2">
              Delivered on {order.deliveredAt.substring(0, 10)}
            </div>
          ) : (
            <div className="bg-red-100 text-red-800 p-2 rounded mt-2">
              Not Delivered
            </div>
          )}
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Payment Method</h2>
          <p>
            <strong>Method:</strong> {order.paymentMethod}
          </p>
          {order.isPaid ? (
            <div className="bg-green-100 text-green-800 p-2 rounded mt-2">
              Paid on {order.paidAt.substring(0, 10)}
            </div>
          ) : (
            <div className="bg-red-100 text-red-800 p-2 rounded mt-2">
              Not Paid
              {!loadingPay && !order.isPaid && (
                <button
                  onClick={() => successPaymentHandler({
                    id: 'simulated_stripe_id',
                    status: 'succeeded',
                    update_time: new Date().toISOString(),
                    email_address: order.user.email,
                  })}
                  className="ml-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded focus:outline-none focus:shadow-outline"
                >
                  Pay Order
                </button>
              )}
              {loadingPay && <p>Processing Payment...</p>}
              {errorPay && <p className="text-red-500">{errorPay}</p>}
            </div>
          )}
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Order Items</h2>
          {order.orderItems.length === 0 ? (
            <p>Order is empty</p>
          ) : (
            <ul>
              {order.orderItems.map((item, index) => (
                <li key={index} className="flex justify-between items-center py-2 border-b">
                  <div className="flex items-center">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover mr-4" />
                    <Link href={`/products/${item.product}`}>
                      <span className="text-blue-500 hover:underline">{item.name}</span>
                    </Link>
                  </div>
                  <div>
                    {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="text-right text-lg font-bold">
          <p>Items: ${order.itemsPrice}</p>
          <p>Shipping: ${order.shippingPrice}</p>
          <p>Tax: ${order.taxPrice}</p>
          <p>Total: ${order.totalPrice}</p>
        </div>
      </div>
    );
  } else {
    content = null; // Or a default message
  }

  return <main className="container mx-auto p-4">{content}</main>;
}