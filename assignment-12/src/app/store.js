import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productsSlice.js";
import cartReducer from "../features/cart/cartSlice.js";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});