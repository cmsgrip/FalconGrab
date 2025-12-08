'use client';

import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../slices/userSlice';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react'; // Import useEffect and useState

export default function Header() {
  const dispatch = useDispatch();
  const router = useRouter();

  const [isMounted, setIsMounted] = useState(false); // State for mounted status

  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.userLogin); // Access userLogin state

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    setIsMounted(true); // Set mounted to true after client-side hydration
  }, []);

  const logoutHandler = () => {
    dispatch(logout());
    router.push('/login'); // Redirect to login page after logout
  };

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <Link href="/">
        <span className="text-xl font-bold">MomiPro</span>
      </Link>
      <nav>
        <ul className="flex space-x-4">
          <li>
            <Link href="/cart">
              <span className="hover:text-gray-300">Cart ({cartCount})</span>
            </Link>
          </li>
          {isMounted && ( // Conditionally render based on mounted status
            userInfo ? (
              <>
                <li>
                  <span className="text-white">Welcome, {userInfo.name}</span>
                </li>
                <li>
                  <button onClick={logoutHandler} className="hover:text-gray-300">
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link href="/login">
                  <span className="hover:text-gray-300">Login</span>
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>
    </header>
  );
}