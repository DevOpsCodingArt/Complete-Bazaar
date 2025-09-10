import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomerProducts from "./CustomerProducts";
import {
  addToCartAsync,
  fetchCustomerData,
  removeFromCartAsync,
} from "../../Store/Slices/customerSlice";
function CustomerHome() {
  const { products, cart, isLoading, errorMessages } = useSelector(
    (state) => state.customer
  );
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCustomerData());
  }, [dispatch]);

  const handleAddToCart = (productId) => {
    console.log("Clicks");

    dispatch(addToCartAsync(productId));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Products</h1>
      {errorMessages > 0 && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {errorMessages}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.length > 0 ? (
          products.map((product) => (
            <CustomerProducts
              handleAddToCart={handleAddToCart}
              key={product._id}
              product={product}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600 text-lg">
              No products found. Start adding some products to your store!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomerHome;
