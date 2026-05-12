// const express = require("express");
// const router = express.Router();

// const { chatbotReply } = require("../controllers/chatbotController");
// const { protect } = require("../middleware/authMiddleware");

// router.post("/", protect, chatbotReply);

// module.exports = router;
const express = require("express");
const router = express.Router();

const { chatbotReply } = require("../controllers/chatbotController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, chatbotReply);

module.exports = router;