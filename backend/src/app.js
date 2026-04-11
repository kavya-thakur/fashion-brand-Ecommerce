const express = require("express");
const productRoute = require("./routes/product.route");
const authRoute = require("./routes/auth.route");
const cartRoute = require("./routes/cart.route");
const paymentRoute = require("./routes/payment.route");
const orderRoute = require("./routes/order.route");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();

// app.use(
//   cors({
//     origin: "https://kavyas.vercel.app",
//     credentials: true,
//   }),
// );

const allowedOrigins = [
  "http://localhost:5173", // ocal
  "http://127.0.0.1:5173", // sometimes needed
  "https://kavyas.vercel.app", // production frontend
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like Postman)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use("/api/payment/webhook", express.raw({ type: "application/json" }));
app.use(express.json());
app.use(cookieParser());
app.use("/api/products", productRoute);
app.use("/api/auth", authRoute);
app.use("/api/cart", cartRoute);
app.use("/api/payment", paymentRoute);
app.use("/api/orders", orderRoute);
module.exports = app;
