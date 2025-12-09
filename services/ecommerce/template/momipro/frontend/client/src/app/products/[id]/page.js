'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../../../slices/singleProductSlice';
import { addToCart } from '../../../slices/cartSlice'; // Import addToCart

export default function ProductDetailsPage() {
  const params = useParams();
  const { id } = params;

  const dispatch = useDispatch();
  const { product, status, error } = useSelector((state) => state.singleProduct);

  const [qty, setQty] = useState(1); // State for quantity

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [dispatch, id]);

  const addToCartHandler = () => {
    dispatch(addToCart({ productId: product._id, qty }));
    // Optionally, show a success message or redirect to cart
  };

  let content;

  if (status === 'loading') {
    content = <p>Loading product details...</p>;
  } else if (status === 'succeeded' && product) {
    content = (
      <div>
        <h1>{product.name}</h1>
        <p>Price: ${product.price}</p>
        <p>Description: {product.description}</p>
        <p>Status: {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}</p>

        {product.countInStock > 0 && (
          <div>
            Qty:
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            >
              {[...Array(product.countInStock).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
          </div>
        )}

        <button onClick={addToCartHandler} disabled={product.countInStock === 0}>
          Add To Cart
        </button>
      </div>
    );
  } else if (status === 'failed') {
    content = <p>Error: {error}</p>;
  } else if (status === 'succeeded' && !product) {
    content = <p>Product not found.</p>;
  }

  return (
    <main>
      {content}
    </main>
  );
}