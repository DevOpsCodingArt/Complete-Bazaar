function CustomerProducts({ product, handleAddToCart, isOrderItem, quantity }) {
  return (
    <div className="bg-white hover:shadow-xl transition-shadow duration-300 rounded-xl overflow-hidden border border-gray-100">
      <div className="relative group">
        <img
          src={"http://localhost:3000/" + product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors">
            {product.name}
          </h2>
          {!isOrderItem && handleAddToCart && (
            <button
              onClick={() => handleAddToCart(product._id)}
              className="p-2 rounded-full hover:bg-red-50 text-red-500 hover:text-red-700 transition-all"
              title="Add to Cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </button>
          )}
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="space-y-2">
          {!isOrderItem && (
            <>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Brand</span>
                <span className="font-medium text-gray-900">{product.brand}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Category</span>
                <span className="font-medium text-gray-900 capitalize">
                  {product.category}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Rating</span>
                <div className="flex items-center gap-1">
                  <span className="font-medium text-gray-900">
                    {product.rating}
                  </span>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, index) => (
                      <span
                        key={index}
                        className={`text-xs ${index < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {isOrderItem && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Quantity</span>
              <span className="font-medium text-gray-900">{quantity}</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <p className="text-xl font-bold text-blue-600">
              Rs {product.price.toLocaleString()}
            </p>
            {!isOrderItem && (
              <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-full">
                In Stock
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerProducts;
