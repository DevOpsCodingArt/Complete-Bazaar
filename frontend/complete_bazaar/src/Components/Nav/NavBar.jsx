// Import necessary dependencies
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiShoppingCart, FiPackage } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Store/Slices/authSlice";

// NavBar component - Main navigation bar with responsive design
function NavBar() {
  // State to control mobile menu visibility
  const [isOpen, setIsOpen] = useState(false);
  // Get authentication state from Redux store
  const { isLoggedIn, userType } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    // Main navigation container with animation
    <motion.nav
      initial={{ y: -100 }} // Start from above viewport
      animate={{ y: 0 }} // Animate to normal position
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-white/90 backdrop-blur-sm shadow-lg sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Logo and main navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            {/* Logo/Brand name */}
            <Link to="/" className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent hover:from-indigo-500 hover:to-blue-400 transition-all duration-300">
                Complete Bazaar
              </h1>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="ml-10 hidden md:flex items-center space-x-1">
              {/* Home Link */}
              {isLoggedIn && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/"
                    className="text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                  >
                    Home
                  </Link>
                </motion.div>
              )}
              {/* Add Product Link for Seller */}
              {isLoggedIn && userType === "seller" && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/add-product"
                    className="text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                  >
                    Add Product
                  </Link>
                </motion.div>
              )}
              {/* Cart and Orders Links for Customer */}
              {isLoggedIn && userType === "buyer" && (
                <>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/cart"
                      className="text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center"
                    >
                      <FiShoppingCart className="mr-2" />
                      Cart
                    </Link>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/orders"
                      className="text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center"
                    >
                      <FiPackage className="mr-2" />
                      Orders
                    </Link>
                  </motion.div>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              {isOpen ? (
                <FiX className="h-6 w-6 text-gray-600" />
              ) : (
                <FiMenu className="h-6 w-6 text-gray-600" />
              )}
            </button>
          </motion.div>

          {/* Right side - Authentication buttons */}
          {isLoggedIn ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden md:flex items-center space-x-2"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  onClick={handleLogout}
                  to="/"
                  className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white px-6 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Logout
                </Link>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="hidden md:flex items-center space-x-2"
            >
              {/* Login Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                >
                  Login
                </Link>
              </motion.div>
              {/* Sign Up Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-500 hover:to-blue-400 text-white px-6 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Sign Up
                </Link>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Menu (Animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-gray-200"
          >
            <div className="px-4 py-2 space-y-1">
              {/* Mobile Menu Links */}
              <Link
                to="/"
                className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg text-sm font-medium transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              {userType === "seller" && (
                <Link
                  to="/add-product"
                  className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg text-sm font-medium transition-all duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  Add Product
                </Link>
              )}
              {userType === "customer" && (
                <>
                  <Link
                    to="/cart"
                    className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg text-sm font-medium transition-all duration-300 flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <FiShoppingCart className="mr-2" />
                    Cart
                  </Link>
                  <Link
                    to="/orders"
                    className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg text-sm font-medium transition-all duration-300 flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <FiPackage className="mr-2" />
                    Orders
                  </Link>
                </>
              )}
              {!isLoggedIn && (
                <>
                  <Link
                    to="/login"
                    className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg text-sm font-medium transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="block px-4 py-2 text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-500 hover:to-blue-400 rounded-lg text-sm font-medium transition-all duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default NavBar;
