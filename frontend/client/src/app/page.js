'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../slices/productSlice';
import Link from 'next/link';

export default function Page() {
  const dispatch = useDispatch();
  const { products, page, pages, status, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  let content;

  if (status === 'loading') {
    content = <p>Loading...</p>;
  } else if (status === 'succeeded') {
    content = (
      <ul>
        {products.map((product) => (
          <li key={product._id}><Link href={`/products/${product._id}`}>{product.name}</Link></li>
        ))}
      </ul>
    );
  } else if (status === 'failed') {
    content = <p>{error}</p>;
  }

  return (
    <main>
      <h1>Welcome to MomiPro</h1>
      <section>
        <p>This is the homepage of our e-commerce application.</p>
        <p>Start exploring our products!</p>
      </section>
      <section>
        <h2>Products</h2>
        {content}
      </section>
    </main>
  );
}
