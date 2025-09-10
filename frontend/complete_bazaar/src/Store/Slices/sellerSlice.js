import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  isLoading: false,
  errorMessages: [],
};

const fetchSellerProducts = createAsyncThunk(
  "seller/fetchSellerProducts",
  async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `http://localhost:3000/api/seller/products/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const body = await response.json();
      if (response.status === 200) {
        return body.products;
      } else {
        throw new Error(body.errorMessages[0]);
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const sellerSlice = createSlice({
  name: "seller",
  initialState: initialState,
  reducers: {
    addProduct(state, action) {
      state.products.push(action.payload);
    },
    setProducts(state, action) {
      state.products = action.payload;
    },
    deleteProduct(state, action) {
      state.products = state.products.filter(
        (product) => product._id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSellerProducts.pending, (state) => {
        state.isLoading = true;
        state.errorMessages = [];
      })
      .addCase(fetchSellerProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload;
      })
      .addCase(fetchSellerProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.errorMessages = [action.error.message];
      });
  },
});

export const { addProduct, setProducts, deleteProduct } = sellerSlice.actions;
export { fetchSellerProducts };
export default sellerSlice.reducer;
