const express = require("express");
const router = express.Router();

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  cancelMyOrder,
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Get My Orders - Logged in User
router.get("/my-orders", protect, getMyOrders);

// Get All Orders - Admin Only
router.get("/all", protect, admin, getAllOrders);

// Cancel My Order - Logged in User
router.put("/:id/cancel", protect, cancelMyOrder);

// Update Order Status - Admin Only
router.put("/:id/status", protect, admin, updateOrderStatus);

// Get Single Order - Logged in User
router.get("/:id", protect, getOrderById);

// Place Order - Logged in User
router.post("/", protect, placeOrder);

module.exports = router;