const User = require("../Models/User");
const Product = require("../Models/Product");
const Order = require("../Models/Order");
const getData = async (req, res) => {
  const userId = req.userId;

  try {
    const user = await User.findById(userId)
      .populate('cart')
      .populate({
        path: 'orders',
        populate: {
          path: 'products.product',
          model: 'Product'
        }
      });

    const products = await Product.find();
    res.status(200).json({
      success: true,
      products,
      cart: user.cart,
      orders: user.orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
};

const addToCart = async (req, res) => {
  try {
    const productId = req.params.productId;
    const userId = req.userId;

    if (!productId || !userId) {
      return res.status(400).json({
        success: false,
        message: "Product ID and User ID are required",
      });
    }

    const user = await User.findById(userId);
    user.cart.push(productId);
    await user.save();
    res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      productId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding product to cart",
      error: error.message,
    });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.userId;

    if (!productId || !userId) {
      return res.status(400).json({
        success: false,
        message: "Product ID and User ID are required",
      });
    }
    const user = await User.findById(userId);
    user.cart.pull(productId);
    await user.save();
    res.status(200).json({
      success: true,
      message: "Product removed from cart successfully",
      productId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error removing product from cart",
      error: error.message,
    });
  }
};

const createOrder = async (req, res, next) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).populate('cart');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Create a map to count quantity of each product
    const productQuantities = new Map();
    user.cart.forEach(product => {
      const productId = product._id.toString();
      productQuantities.set(productId, (productQuantities.get(productId) || 0) + 1);
    });

    // Create products array with quantities
    const productsWithQuantity = Array.from(productQuantities.entries()).map(([productId, quantity]) => ({
      product: productId,
      quantity: quantity
    }));

    // Calculate total amount
    let totalAmount = 0;
    user.cart.forEach((product) => {
      totalAmount += product.price;
    });

    const order = new Order({
      products: productsWithQuantity,
      totalAmount,
      customer: userId,
    });

    await order.save();
    
    // Populate the order with product details before sending response
    const populatedOrder = await Order.findById(order._id).populate('products.product');

    user.orders.push(order._id);
    user.cart = [];
    await user.save();

    res.status(200).json({
      success: true,
      order: populatedOrder
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating order",
      error: error.message
    });
  }
};

module.exports = {
  getData,
  addToCart,
  removeFromCart,
  createOrder,
};
