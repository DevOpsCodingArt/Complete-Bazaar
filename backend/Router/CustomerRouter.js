const express = require("express");
const customerRouter = express.Router();
const customerController = require("../Controller/CustomerController");

customerRouter.get("/data", customerController.getData);
customerRouter.post("/cart/:productId", customerController.addToCart);
customerRouter.delete("/cart/:productId", customerController.removeFromCart);
customerRouter.post("/order", customerController.createOrder);

module.exports = customerRouter;
