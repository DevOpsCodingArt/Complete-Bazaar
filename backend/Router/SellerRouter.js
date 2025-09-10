const express = require("express");
const {
  createProduct,
  getProduct,
  deleteProduct,
} = require("../Controller/SellerController");
const sellerRouter = express.Router();
const multer = require("multer");

// // Basic seller routes
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "Uploads/");
  },
  filename: function (req, file, cb) {
    const randomString = Math.random().toString(36).substring(2, 8);
    cb(null, randomString + "-" + file.originalname);
  },
});

sellerRouter.post(
  "/product",
  multer({ storage: storage }).single("image"),
  createProduct
);
sellerRouter.get("/products", getProduct);
sellerRouter.delete("/products/:id", deleteProduct);

module.exports = sellerRouter;
