const express = require("express");
const { Product } = require("../models");
const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.findAll({
      where: { is_active: true },
      order: [["created_at", "DESC"]],
    });
    res.json({
      success: true,
      data: products,
      count: products.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching products",
      error: error.message,
    });
  }
});

// GET single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching product",
      error: error.message,
    });
  }
});

module.exports = router;
