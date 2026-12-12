import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "./features/productsSlice.js";
import cartReducer from "./features/cart/cartSlice.js";
import authReducer from "./features/auth/authslice.js";
import ordersReducer from "./features/orders/ordersSlice.js";

// Load saved cart from localStorage
let savedCart = [];

try {
  savedCart = JSON.parse(localStorage.getItem("cart")) || [];
} catch {
  savedCart = [];
}

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },

  preloadedState: {
    cart: {
      items: savedCart,
    },
  },
});

// Save cart whenever Redux state changes
store.subscribe(() => {
  localStorage.setItem(
    "cart",
    JSON.stringify(store.getState().cart.items)
  );
});
