const express = require("express");
const router = express.Router();

const {
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/order.controller");

const { protect, isAdmin } = require("../Middleware/auth.middleware");

router.get("/", protect, getUserOrders);

router.get("/admin", protect, isAdmin, getAllOrders);
router.patch("/:id", protect, isAdmin, updateOrderStatus);

module.exports = router;
