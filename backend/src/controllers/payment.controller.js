const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const orderModel = require("../models/order.model");

/*  CREATE ORDER  */

// async function createOrder(req, res) {
//   console.log("BODY:", req.body);
//   try {
//     const { amount, orderId, customer, metadata } = req.body;

//     // ✅ FIXED VALIDATION
//     if (amount === undefined || !orderId || !customer || !metadata) {
//       return res.status(400).json({
//         error: "Missing required fields",
//       });
//     }

//     if (!customer.email) {
//       return res.status(400).json({
//         error: "Email required",
//       });
//     }

//     if (!customer.phone || customer.phone.length < 10) {
//       return res.status(400).json({
//         error: "Valid phone required",
//       });
//     }

//     if (!metadata.items || metadata.items.length === 0) {
//       return res.status(400).json({
//         error: "Cart is empty",
//       });
//     }

//     const cleanPhone = String(customer.phone).replace(/\D/g, "").slice(-10);

//     const items = metadata.items.map((i) => {
//       if (!i.product) throw new Error("Invalid product");

//       return {
//         product: typeof i.product === "object" ? i.product._id : i.product,
//         quantity: i.quantity || 1,
//       };
//     });

//     await orderModel.create({
//       orderId: String(orderId),
//       user: metadata?.userId,
//       items,
//       customer: {
//         name: metadata?.customerName,
//         email: customer.email,
//         phone: cleanPhone,
//         address: metadata?.address,
//       },
//       pricing: {
//         total: Number(amount),
//         shipping: Number(metadata?.shipping || 0),
//         subtotal: Number(metadata?.subtotal || 0),
//       },
//       status: "pending",
//     });
//     const safeAmount = Number(amount);

//     if (!safeAmount || safeAmount <= 0) {
//       return res.status(400).json({
//         error: "Invalid order amount",
//       });
//     }

//     const response = await fetch("https://sandbox.cashfree.com/pg/orders", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "x-client-id": process.env.CASHFREE_CLIENT_ID,
//         "x-client-secret": process.env.CASHFREE_CLIENT_SECRET,
//         "x-api-version": "2022-09-01",
//       },
//       body: JSON.stringify({
//         order_id: String(orderId),
//         order_amount: safeAmount, // ✅ FIXED
//         order_currency: "INR",

//         customer_details: {
//           customer_id: String(customer.id || "guest"),
//           customer_email: customer.email,
//           customer_phone: cleanPhone,
//         },

//         order_meta: {
//           return_url: `http://localhost:5173/payment-result?order_id=${orderId}`,
//           notify_url: "http://localhost:3000/api/payment/webhook",
//         },
//       }),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       console.error("❌ Cashfree Error:", data);
//       return res.status(500).json({
//         error: data.message || "Cashfree failed",
//       });
//     }

//     // ✅ THIS IS IMPORTANT
//     return res.json(data);

//     res.json({ success: true });
//   } catch (err) {
//     console.error("❌ FULL ERROR:", err);

//     res.status(500).json({
//       error: err.message || "Server error",
//     });
//   }
// }
const orderModel = require("../models/order.model");

async function createOrder(req, res) {
  try {
    const { amount, orderId, customer, metadata } = req.body;

    //  VALIDATION
    if (!amount || !orderId || !customer || !metadata) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (!customer.email) {
      return res.status(400).json({ error: "Email required" });
    }

    if (!customer.phone || customer.phone.length < 10) {
      return res.status(400).json({ error: "Valid phone required" });
    }

    if (!metadata.items || metadata.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const cleanPhone = String(customer.phone).replace(/\D/g, "").slice(-10);

    const safeAmount = Number(amount);
    if (!safeAmount || safeAmount <= 0) {
      return res.status(400).json({ error: "Invalid order amount" });
    }

    //  PREVENT DUPLICATE ORDER
    const existingOrder = await orderModel.findOne({ orderId });
    if (existingOrder) {
      return res.status(400).json({ error: "Order already exists" });
    }

    //  PREPARE ITEMS
    const items = metadata.items.map((i) => ({
      product: typeof i.product === "object" ? i.product._id : i.product,
      quantity: i.quantity || 1,
    }));

    //  CREATE PAYMENT ORDER (Cashfree)
    const response = await fetch("https://sandbox.cashfree.com/pg/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": process.env.CASHFREE_CLIENT_ID,
        "x-client-secret": process.env.CASHFREE_CLIENT_SECRET,
        "x-api-version": "2022-09-01",
      },
      body: JSON.stringify({
        order_id: String(orderId),
        order_amount: safeAmount,
        order_currency: "INR",

        customer_details: {
          customer_id: String(customer.id || "guest"),
          customer_email: customer.email,
          customer_phone: cleanPhone,
        },

        order_meta: {
          return_url: `${process.env.FRONTEND_URL}/payment-result?order_id=${orderId}`,
          notify_url: `${process.env.BACKEND_URL}/api/payment/webhook`,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("❌ Cashfree Error:", data);
      return res.status(500).json({
        error: data.message || "Cashfree failed",
      });
    }

    // SAVE ORDER ONLY AFTER SUCCESS
    await orderModel.create({
      orderId: String(orderId),
      user: metadata?.userId,
      items,
      customer: {
        name: metadata?.customerName,
        email: customer.email,
        phone: cleanPhone,
        address: metadata?.address,
      },
      pricing: {
        total: safeAmount,
        shipping: Number(metadata?.shipping || 0),
        subtotal: Number(metadata?.subtotal || 0),
      },
      status: "pending",
    });

    return res.json(data);
  } catch (err) {
    console.error("❌ FULL ERROR:", err);
    return res.status(500).json({
      error: err.message || "Server error",
    });
  }
}

module.exports = { createOrder };
/*  VERIFY PAYMENT  */
const verifyPayment = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await orderModel.findOne({ orderId });

    if (order?.status === "paid") {
      return res.json({ status: "paid", order_id: orderId });
    }

    if (order?.status === "failed") {
      return res.json({ status: "failed", order_id: orderId });
    }

    // 🔁 Check Cashfree
    const response = await fetch(
      `https://sandbox.cashfree.com/pg/orders/${orderId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "x-client-id": process.env.CASHFREE_CLIENT_ID,
          "x-client-secret": process.env.CASHFREE_CLIENT_SECRET,
          "x-api-version": "2022-09-01",
        },
      },
    );

    const data = await response.json();

    let status = "checking";
    const cfStatus = data.order_status?.toUpperCase();

    if (cfStatus === "PAID") {
      status = "paid";

      await orderModel.findOneAndUpdate({ orderId }, { status: "paid" });
    } else if (["FAILED", "CANCELLED"].includes(cfStatus)) {
      status = "failed";

      await orderModel.findOneAndUpdate({ orderId }, { status: "failed" });
    }

    return res.json({ status, order_id: orderId });
  } catch (err) {
    console.error("❌ Verify Error:", err);
    res.status(500).json({ message: "Verification failed" });
  }
};

/*  WEBHOOK  */
const cashfreeWebhook = async (req, res) => {
  try {
    const event = req.body;

    const orderData = event?.data?.order;
    const paymentData = event?.data?.payment;

    const orderId = orderData?.order_id;
    const paymentStatus = paymentData?.payment_status;

    console.log(`🔔 Webhook: ${orderId} → ${paymentStatus}`);

    if (!orderId) return res.status(400).send("No order id");

    const order = await orderModel.findOne({ orderId });

    if (paymentStatus === "SUCCESS") {
      if (!order) {
        await orderModel.create({
          orderId,
          status: "paid_manual_verify",
          pricing: { total: orderData?.order_amount },
        });
      } else {
        order.status = "paid";
        order.paymentId = paymentData?.cf_payment_id;
        await order.save();
      }
    }

    if (paymentStatus === "FAILED") {
      if (order) {
        order.status = "failed";
        await order.save();
      }
    }

    res.status(200).send("OK");
  } catch (err) {
    console.error("❌ Webhook Error:", err);
    res.status(200).send("Handled");
  }
};

module.exports = { createOrder, verifyPayment, cashfreeWebhook };
