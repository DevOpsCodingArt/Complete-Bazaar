const ProductSchema = require("../Models/Product");

module.exports.createProduct = async (req, res, next) => {
  const { name, brand, price, description, category, rating } = req.body;
  const sellerId = req.userId;

  if (!req.file) {
    return res.status(400).json({
      message: "Image is required",
    });
  }
  const imageUrl = req.file.path;
  try {
    const product = new ProductSchema({
      name,
      brand,
      price,
      description,
      category,
      rating,
      imageUrl,
      seller: sellerId,
    });

    await product.save();
    return res.status(201).json({
      message: "Product Created",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

exports.getProduct = async (req, res) => {
  const sellerId = req.userId;
  try {
    const products = await ProductSchema.find({ seller: sellerId });
    return res.status(200).json({
      message: "Products Fetched",
      products,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
exports.deleteProduct = async (req, res) => {
  const productId = req.params.id;
  const sellerId = req.userId;

  if (!productId) {
    return res.status(400).json({
      message: "Product ID is required",
    });
  }
  try {
    const product = await ProductSchema.findOne({
      _id: productId,
      seller: sellerId,
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    await product.deleteOne();
    return res.status(200).json({
      message: "Product Deleted",
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};
