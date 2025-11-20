import { configureStore } from '@reduxjs/toolkit';

import { loadCartItems, saveCartItems } from '../utils/storage';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';

// Hydrate cart from localStorage (lightweight persistence)
const preloadedCart = loadCartItems();

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer
  },
  preloadedState: preloadedCart ? { cart: { items: preloadedCart } } : undefined
});

// Persist cart on every change (could debounce in a real app)
store.subscribe(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const state = store.getState() as any;
  if (state?.cart?.items) {
    saveCartItems(state.cart.items);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
