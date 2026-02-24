import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

// Store principal de Redux con el reducer del carrito
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;