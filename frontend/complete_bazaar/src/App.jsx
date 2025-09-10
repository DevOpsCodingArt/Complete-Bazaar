import AddProduct from "./Components/AddProduct";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./Components/Nav/NavBar";
import Login from "./Components/Auth/Login";
import SignUp from "./Components/Auth/SignUp";
import HomePage from "./Components/HomePage";
import { useSelector } from "react-redux";
import SellerHome from "./Components/Seller/SellerHome";
import CustomerHome from "./Components/Customer/CustomerHome";
import Cart from "./Components/Customer/Cart";
import Orders from "./Components/Customer/Orders";

function App() {
  const { userType, isLoggedIn } = useSelector((state) => state.auth);
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <NavBar />
        <main className="flex-grow container mx-auto">
          <Routes>
            <Route
              path="/"
              element={
                isLoggedIn ? (
                  userType === "seller" ? (
                    <SellerHome />
                  ) : (
                    <CustomerHome />
                  )
                ) : (
                  <HomePage />
                )
              }
            />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/seller/home" element={<SellerHome />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
