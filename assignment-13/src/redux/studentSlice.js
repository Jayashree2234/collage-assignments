import { createSlice } from "@reduxjs/toolkit";

const savedStudents = JSON.parse(
  localStorage.getItem("students") || "[]"
);

const savedAttendance = JSON.parse(
  localStorage.getItem("attendance") || "[]"
);

const initialState = {
  students: savedStudents,
  attendance: savedAttendance,
};

const studentSlice = createSlice({
  name: "students",
  initialState,

  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    markAttendance: (state, action) => {
      const index = state.attendance.findIndex(
        (item) =>
          item.studentId === action.payload.studentId &&
          item.date === action.payload.date &&
          item.subject === action.payload.subject
      );

      if (index === -1) {
        state.attendance.push(action.payload);
      } else {
        state.attendance[index] = action.payload;
      }
    },

    updateAttendance: (state, action) => {
      const index = state.attendance.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.attendance[index] = action.payload;
      }
    },

    deleteAttendance: (state, action) => {
      state.attendance = state.attendance.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const {
  addStudent,
  deleteStudent,
  updateStudent,
  markAttendance,
  updateAttendance,
  deleteAttendance,
} = studentSlice.actions;

export default studentSlice.reducer;