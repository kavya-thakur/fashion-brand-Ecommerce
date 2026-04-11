const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: String,
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "product",
        },
        quantity: Number,
      },
    ],
    customer: {
      name: String,
      email: String,
      phone: String,
      address: String,
    },
    pricing: {
      subtotal: Number,
      shipping: Number,
      total: Number,
    },
    status: {
      type: String,
      enum: [
        "pending",
        "pending_payment",
        "paid",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "failed",
      ],
      default: "pending_payment",
    },
    paymentId: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("order", orderSchema);
