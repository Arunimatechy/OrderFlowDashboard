import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import userReducer from "../features/userSlice";
import dashboardReducer from "../features/dashboardSlice";
import orderReducer from "../features/orderSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    dashboard: dashboardReducer,
    orders: orderReducer,
  },
});