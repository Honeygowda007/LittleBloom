const express = require("express");
const router = express.Router();
const { optionalAuth } = require("../middleware/authMiddleware");
const { chatWithAssistant } = require("../controllers/chatbotController");

router.post("/chat", optionalAuth, chatWithAssistant);

module.exports = router;
