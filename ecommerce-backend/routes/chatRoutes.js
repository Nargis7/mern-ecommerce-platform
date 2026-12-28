
const express = require("express");
const router = express.Router();

const {
  chatWithBot,
} = require("../controllers/chatController");

const {
  protect,
} = require("../middleware/authMiddleware");

// All chatbot requests require login
router.post("/", protect, chatWithBot);

module.exports = router;
