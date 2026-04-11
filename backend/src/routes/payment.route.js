const express = require("express");
const paymentController = require("../controllers/payment.controller");
const router = express.Router();

router.post("/create", paymentController.createOrder);
router.get("/verify/:orderId", paymentController.verifyPayment);
router.post("/webhook", paymentController.cashfreeWebhook);

module.exports = router;
