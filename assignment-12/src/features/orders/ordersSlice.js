import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    addOrder: (state, action) => {
      state.orders.push({
        id: Date.now(),
        ...action.payload,
        date: new Date().toLocaleString(),
      });
    },

    clearOrders: (state) => {
      state.orders = [];
    },
  },
});

export const { addOrder, clearOrders } = ordersSlice.actions;

export default ordersSlice.reducer;