function SellerProducts({ product, handleDeleteProduct }) {
  return (
    <div className="bg-white hover:shadow-xl transition-shadow duration-300 rounded-xl overflow-hidden border border-gray-100">
      <div className="relative group">
        <img
          src={"http://localhost:3000/" + product.imageUrl}
          alt={product.name}
          className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
            {product.name}
          </h2>
          <button
            onClick={() => handleDeleteProduct(product._id)}
            className="text-red-500 hover:text-red-700 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          {product.description}
        </p>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Brand</span>
            <span className="font-medium text-gray-800">{product.brand}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Category</span>
            <span className="font-medium text-gray-800">
              {product.category}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Rating</span>
            <span className="flex items-center gap-1">
              <span className="font-medium text-gray-800">
                {product.rating}
              </span>
              <span className="text-yellow-400">★</span>
            </span>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <p className="text-2xl font-bold text-blue-600">
            Rs {product.price.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}

export default SellerProducts;
