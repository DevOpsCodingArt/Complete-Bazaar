import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  errorMessages: [],
  products: [],
  orders: [],
  cart: [],
};

const fetchCustomerData = createAsyncThunk(
  "customer/fetchCustomerData",
  async () => {
    const response = await fetch("http://localhost:3000/api/customer/data", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    if (response.status === 200) {
      return data;
    } else {
      throw new Error("Failed to fetch customer data");
    }
  }
);

const addToCartAsync = createAsyncThunk(
  "customer/addToCart",
  async (productId) => {
    const response = await fetch(
      `http://localhost:3000/api/customer/cart/${productId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    if (response.status === 400) {
      throw new Error("Product already in cart");
    }
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    if (response.status === 200) {
      return data;
    }
  }
);

const removeFromCartAsync = createAsyncThunk(
  "customer/removeFromCart",
  async (productId) => {
    const response = await fetch(
      `http://localhost:3000/api/customer/cart/${productId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  }
);
const placeOrder = createAsyncThunk("customer/placeOrder", async () => {
  const response = await fetch(`http://localhost:3000/api/customer/order/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  console.log("sended");

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data;
});

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomerData.pending, (state) => {
        state.isLoading = true;
        state.errorMessages = [];
      })
      .addCase(fetchCustomerData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.errorMessages = [];
        state.products = action.payload.products;
        state.cart = action.payload.cart;
        state.orders = action.payload.orders; // Update orders from API response
      })
      .addCase(fetchCustomerData.rejected, (state, action) => {
        state.isLoading = false;
        state.errorMessages.push(action.error.message);
      })
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.cart = action.payload.cart;
      })
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        state.cart = action.payload.cart;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.orders.push(action.payload.order); // Update orders array instead of order
        state.cart = [];
      });
  },
});

export const { addToCart, removeFromCart } = customerSlice.actions;
export { fetchCustomerData, addToCartAsync, removeFromCartAsync, placeOrder };
export default customerSlice.reducer;
