
const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

// Get User Cart
router.get("/", protect, getCart);

// Add Product to Cart
router.post("/add", protect, addToCart);

// Update Product Quantity
router.put("/update/:productId", protect, updateCartItem);

// Remove Product from Cart
router.delete("/remove/:productId", protect, removeFromCart);

// Clear Cart
router.delete("/clear", protect, clearCart);

module.exports = router;
