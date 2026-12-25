
const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  deleteUser,
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Get All Users - Admin Only
router.get("/", protect, admin, getAllUsers);

// Delete User - Admin Only
router.delete("/:id", protect, admin, deleteUser);

module.exports = router;
