// const express = require("express");
// const cartController = require("../controllers/cart.controller");
// const router = express.Router();

// router.post("/", cartController.addToCart);
// router.get("/", cartController.fetchCart);
// router.delete("/clear", cartController.clearCart);
// router.patch("/:id", cartController.updateCart);
// router.delete("/:id", cartController.deleteCartItem);
// module.exports = router;

const express = require("express");
const cartController = require("../controllers/cart.controller");
const { protect } = require("../Middleware/auth.middleware");

const router = express.Router();

router.post("/", protect, cartController.addToCart);
router.get("/", protect, cartController.fetchCart);
router.delete("/clear", protect, cartController.clearCart);
router.patch("/:id", protect, cartController.updateCart);
router.delete("/:id", protect, cartController.deleteCartItem);

module.exports = router;
