import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slices/authSlice";
import sellerReducer from "./Slices/sellerSlice";
import customerReducer from "./Slices/customerSlice";
const store = configureStore({
  reducer: {
    auth: authReducer,
    seller: sellerReducer,
    customer: customerReducer,
  },
});

export default store;
