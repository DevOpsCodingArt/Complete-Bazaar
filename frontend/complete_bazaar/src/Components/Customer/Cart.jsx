import React, { useEffect } from "react";
import { FaShoppingCart, FaTrash } from "react-icons/fa";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCustomerData,
  placeOrder,
  removeFromCartAsync,
} from "../../Store/Slices/customerSlice";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    products = [],
    cart = [],
    isLoading,
    errorMessages,
  } = useSelector((state) => state.customer);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems =
    products?.filter((product) => cart?.includes(product?._id)) || [];
  useEffect(() => {
    if (token) {
      dispatch(fetchCustomerData());
    }
  }, [dispatch, token]);

  const handleRemoveFromCart = async (productId) => {
    if (token) {
      await dispatch(removeFromCartAsync(productId));
    }
  };
  const handlePlaceOrer = async () => {
    if (token) {
      await dispatch(placeOrder());
      console.log("function");

      navigate("/orders");
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const calculateTotal = () => {
    const subtotal = cartItems.reduce((acc, product) => acc + product.price, 0);
    const shipping = 10.0;
    const tax = subtotal * 0.05;
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  };

  const { subtotal, shipping, tax, total } = calculateTotal();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-8">
        <FaShoppingCart className="text-2xl text-gray-700" />
        <h1 className="text-2xl font-bold">
          Shopping Cart ({cartItems.length} items)
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">Your cart is empty</p>
              </div>
            ) : (
              cartItems.map((product) => (
                <div
                  key={product._id}
                  className="flex items-center justify-between border-b pb-4 mb-4"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={"http://localhost:3000/" + product.imageUrl}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-gray-600">{product.category}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <AiOutlineMinus className="text-gray-600" />
                        </button>
                        <span className="mx-2">1</span>
                        <button className="p-1 hover:bg-gray-100 rounded">
                          <AiOutlinePlus className="text-gray-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-semibold">${product.price}</span>
                    <button
                      className="text-red-500 hover:text-red-700 mt-2"
                      onClick={() => handleRemoveFromCart(product._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Cart Summary Section */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold mb-4">Cart Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg mt-6 hover:bg-blue-700 transition duration-200"
              disabled={cartItems.length === 0}
              onClick={() => {
                handlePlaceOrer();
              }}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
