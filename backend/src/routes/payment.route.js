const express = require("express");
const paymentController = require("../controllers/payment.controller");
const { protect } = require("../Middleware/auth.middleware");

const router = express.Router();

router.post("/create", protect, paymentController.createOrder);
router.get("/verify/:orderId", paymentController.verifyPayment);
router.post("/webhook", paymentController.cashfreeWebhook);

module.exports = router;
