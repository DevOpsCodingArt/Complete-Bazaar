import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomerProducts from "./CustomerProducts";
import { fetchCustomerData } from "../../Store/Slices/customerSlice";

function Orders() {
  const {
    orders = [],
    isLoading,
    errorMessages,
  } = useSelector((state) => state.customer || {});
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCustomerData());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12 max-w-7xl">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900 tracking-tight">
        Your Orders
      </h1>
      {errorMessages && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-red-500"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{errorMessages}</p>
            </div>
          </div>
        </div>
      )}
      <div className="space-y-8">
        {orders.length > 0 ? (
          orders.map((order) => (
            <div
              key={order?._id}
              className="bg-white rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-xl border border-gray-100"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">
                      Order ID:
                    </span>
                    <span className="text-sm font-mono text-gray-700">
                      {order?._id}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-500">
                      Date:
                    </span>
                    <span className="text-sm text-gray-700">
                      {order?.createdAt
                        ? new Date(order.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )
                        : "N/A"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <p className="text-2xl font-bold text-gray-900">
                    Rs {order?.totalAmount?.toLocaleString() || "0"}
                  </p>
                  <span
                    className={`px-4 py-1 rounded-full text-sm font-medium capitalize
                    ${
                      order?.status === "delivered"
                        ? "bg-green-100 text-green-800"
                        : order?.status === "cancelled"
                        ? "bg-red-100 text-red-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {order?.status || "Processing"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {order?.products?.map((item) => (
                  <CustomerProducts
                    key={item?._id}
                    product={item?.product}
                    quantity={item?.quantity}
                    isOrderItem={true}
                  />
                )) || null}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            <p className="mt-4 text-xl font-medium text-gray-600">
              No orders found
            </p>
            <p className="mt-2 text-gray-500">
              Start shopping to see your orders here!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
