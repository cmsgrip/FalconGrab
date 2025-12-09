import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';
import singleProductReducer from './slices/singleProductSlice';
import cartReducer from './slices/cartSlice';
import userReducer from './slices/userSlice';
import orderReducer from './slices/orderSlice';

const store = configureStore({
  reducer: {
    products: productReducer,
    singleProduct: singleProductReducer,
    cart: cartReducer,
    userLogin: userReducer,
    orderCreate: orderReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;