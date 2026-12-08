import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "./studentSlice";

export const store = configureStore({
  reducer: {
    students: studentReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "students",
    JSON.stringify(state.students.students)
  );

  localStorage.setItem(
    "attendance",
    JSON.stringify(state.students.attendance)
  );
});