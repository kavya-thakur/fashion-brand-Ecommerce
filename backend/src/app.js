const express = require("express");
const productRoute = require("./routes/product.route");
const authRoute = require("./routes/auth.route");
const cartRoute = require("./routes/cart.route");
const paymentRoute = require("./routes/payment.route");
const orderRoute = require("./routes/order.route");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();

app.use(
  cors({
    origin: "https://kavyas.vercel.app",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/products", productRoute);
app.use("/api/auth", authRoute);
app.use("/api/cart", cartRoute);
app.use("/api/payment", paymentRoute);
app.use("/api/orders", orderRoute);
module.exports = app;
