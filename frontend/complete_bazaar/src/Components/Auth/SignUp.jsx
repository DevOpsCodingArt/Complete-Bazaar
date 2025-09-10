import { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "buyer",
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  const validateForm = () => {
    let tempErrors = {};

    if (formData.firstName.length < 2) {
      tempErrors.firstName = "First name must be at least 2 characters";
    }
    if (formData.lastName.length < 2) {
      tempErrors.lastName = "Last name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      tempErrors.password =
        "Password must be at least 8 characters and contain uppercase, lowercase, number and special character";
    }

    if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      try {
        const response = await fetch("http://localhost:3000/api/auth/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });
        if (response.status === 201) {
          navigate("/login");
        }
      } catch (error) {
        console.error("Signup error:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const getInputClassName = (fieldName) => {
    return `block w-full px-3 py-4 border-0 placeholder-gray-400 text-gray-900 focus:outline-none sm:text-sm ${
      errors[fieldName] ? "bg-red-50" : ""
    }`;
  };

  const getContainerClassName = (fieldName) => {
    return `flex items-center border rounded-lg px-3 bg-white focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500 transition-all duration-300 ${
      errors[fieldName] ? "border-red-500" : ""
    }`;
  };

  const renderFormField = (field, icon, type = "text", placeholder) => (
    <motion.div key={field} variants={itemVariants} className="relative">
      <div className={getContainerClassName(field)}>
        {icon}
        <input
          type={type}
          name={field}
          value={formData[field]}
          onChange={handleChange}
          required
          className={getInputClassName(field)}
          placeholder={placeholder}
        />
      </div>
      {errors[field] && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-1 text-xs text-red-500"
        >
          {errors[field]}
        </motion.p>
      )}
    </motion.div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-500 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-md w-full space-y-8 bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-white/20"
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
            Create your account
          </h2>
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/login"
              className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-300"
            >
              Sign in
            </a>
          </p>
        </motion.div>

        <motion.form
          variants={containerVariants}
          onSubmit={handleSubmit}
          className="mt-8 space-y-6"
        >
          <div className="space-y-4">
            <AnimatePresence>
              {renderFormField(
                "firstName",
                <FaUser className="h-5 w-5 text-gray-400" />,
                "text",
                "First Name"
              )}
              {renderFormField(
                "lastName",
                <FaUser className="h-5 w-5 text-gray-400" />,
                "text",
                "Last Name"
              )}
              {renderFormField(
                "email",
                <FaEnvelope className="h-5 w-5 text-gray-400" />,
                "email",
                "Email address"
              )}
              {renderFormField(
                "password",
                <FaLock className="h-5 w-5 text-gray-400" />,
                "password",
                "Password"
              )}
              {renderFormField(
                "confirmPassword",
                <FaLock className="h-5 w-5 text-gray-400" />,
                "password",
                "Confirm Password"
              )}

              <motion.div
                key="userType"
                variants={itemVariants}
                className="relative"
              >
                <div className={getContainerClassName("userType")}>
                  <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleChange}
                    className={getInputClassName("userType")}
                  >
                    <option value="buyer">Buyer</option>
                    <option value="seller">Seller</option>
                  </select>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            {isLoading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            ) : (
              "Sign up"
            )}
          </motion.button>
        </motion.form>
      </motion.div>
    </div>
  );
}

export default SignUp;
