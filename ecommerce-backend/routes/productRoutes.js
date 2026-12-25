
const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  uploadProductImage,
  addProduct,
  addMultipleProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Get all products - Public
router.get("/", getProducts);

// Get single product - Public
router.get("/:id", getProductById);

// Upload multiple product images - Admin only
router.post(
  "/upload",
  protect,
  admin,
  upload.array("images", 10),
  uploadProductImage
);

// Add multiple products - Admin only
router.post("/bulk", protect, admin, addMultipleProducts);

// Add single product - Admin only
router.post("/", protect, admin, addProduct);

// Update product - Admin only
router.put("/:id", protect, admin, updateProduct);

// Delete product - Admin only
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;
