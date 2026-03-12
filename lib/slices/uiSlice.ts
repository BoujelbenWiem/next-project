// lib/slices/uiSlice.ts
import { createSlice } from "@reduxjs/toolkit";

interface Notification {
  status: "success" | "error";
  title: string;
  message: string;
}

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    notification: null as Notification | null
  },
  reducers: {
    showNotification(state, action) {
      state.notification = {
        status: action.payload.status,
        title: action.payload.title,
        message: action.payload.message
      };
    },
    hideNotification(state) {
      state.notification = null;
    }
  }
});

export const uiActions = uiSlice.actions;
export default uiSlice.reducer;