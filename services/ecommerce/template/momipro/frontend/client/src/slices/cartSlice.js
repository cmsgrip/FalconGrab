import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
  cartItems: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Async Thunks for Backend API Interaction
export const getCart = createAsyncThunk('cart/getCart', async (_, { getState }) => {
  const { userLogin: { userInfo } } = getState();

  const config = {
    headers: {
      Authorization: `Bearer ${userInfo.token}`,
    },
  };
  const { data } = await axios.get('/api/cart', config);
  return data.cartItems;
});

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, qty }, { getState }) => {
    const { userLogin: { userInfo } } = getState();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    };
    const { data } = await axios.post('/api/cart', { productId, qty }, config);
    return data.cartItems;
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (productId, { getState }) => {
    const { userLogin: { userInfo } } = getState();

    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };
    await axios.delete(`/api/cart/${productId}`, config);
    // After deletion, refetch cart to ensure consistency
    return getState().cart.cartItems.filter(item => (item.product && item.product._id ? item.product._id : item.product) !== productId);
  }
);

export const updateCartItemQuantity = createAsyncThunk(
  'cart/updateCartItemQuantity',
  async ({ productId, qty }, { getState }) => {
    const { userLogin: { userInfo } } = getState();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    };
    const { data } = await axios.put(`/api/cart/${productId}`, { qty }, config);
    return data.cartItems;
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    cartReset: (state) => {
      state.cartItems = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getCart.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems = action.payload;

      })
      .addCase(getCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems = action.payload;

      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems = action.payload;

      })
      .addCase(updateCartItemQuantity.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cartItems = action.payload;

      });
  },
});

export const { cartReset } = cartSlice.actions;
export default cartSlice.reducer;