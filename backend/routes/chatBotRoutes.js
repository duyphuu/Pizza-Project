const express = require("express");
const router = express.Router();
// Nhớ import thêm hàm getChatHistory
const {
  chatWithDify,
  getChatHistory,
} = require("../controllers/chatBotController");

// 1. Route gửi tin nhắn (POST) - Code cũ của bạn
router.post("/", chatWithDify);

// 2. Route lấy lịch sử (GET) - Code mới
// Đường dẫn sẽ là: GET /api/chat/history?conversation_id=...
router.get("/history", getChatHistory);

module.exports = router;
