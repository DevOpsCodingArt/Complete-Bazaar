const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const sellerRouter = require("./Router/SellerRouter");
const { pageNotFound } = require("./Controller/Errors");
const authRouter = require("./Router/authRouter");
const { isLoggedIn, isSeller, isBuyer } = require("./MiddleWare/auth");
const customerRouter = require("./Router/CustomerRouter");
require("dotenv").config();
const PORT = process.env.PORT || 3000;

const app = express();

// Middleware
app.use(express.json());
app.use("/Uploads", express.static("Uploads"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

// MongoDB Connection URI

// MongoDB Connection URI
const MONGODB_URI = `mongodb+srv://${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@${process.env.MONGO_CLUSTER}.eg24g.mongodb.net/${process.env.MONGO_DATABASE}?retryWrites=true&w=majority&appName=ZayanSheikh`;

// Define routes here
app.use("/api/seller", isLoggedIn, isSeller, sellerRouter);
app.use("/api/customer", isLoggedIn, isBuyer, customerRouter);
app.use("/api/auth", authRouter);

// Error handling middleware
app.use(pageNotFound);

// Start the server
// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });
