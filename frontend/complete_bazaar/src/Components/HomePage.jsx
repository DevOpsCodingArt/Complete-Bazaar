import { motion } from "framer-motion";
import { FiShoppingBag, FiTruck, FiCreditCard, FiHeart } from "react-icons/fi";

function HomePage() {
  return (
    <>
      <div className="max-w-7xl mx-auto">
        <div className="text-center py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl"
          >
            <span className="block">Welcome to</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              Complete Bazaar
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl"
          >
            Your one-stop shop for all your shopping needs. Discover amazing
            products at great prices.
          </motion.p>
          <div className="mt-10 flex justify-center gap-3">
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              href="/signup"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600"
            >
              Get Started
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              href="/add-product"
              className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200"
            >
              Add Product
            </motion.a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="py-12 bg-white rounded-2xl shadow-xl"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-indigo-600 to-blue-500 text-white mx-auto">
                  <FiShoppingBag className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">
                  Wide Selection
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  Browse through thousands of products from various categories.
                </p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-indigo-600 to-blue-500 text-white mx-auto">
                  <FiTruck className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">
                  Fast Delivery
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  Get your products delivered quickly and securely.
                </p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-indigo-600 to-blue-500 text-white mx-auto">
                  <FiCreditCard className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">
                  Secure Payments
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  Your transactions are always safe and secure.
                </p>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-r from-indigo-600 to-blue-500 text-white mx-auto">
                  <FiHeart className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-medium text-gray-900">
                  Customer Love
                </h3>
                <p className="mt-2 text-base text-gray-500">
                  Join thousands of satisfied customers.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export default HomePage;
