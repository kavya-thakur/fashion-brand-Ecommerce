const express = require("express");
const cartController = require("../controllers/cart.controller");
const router = express.Router();

router.post("/", cartController.addToCart);
router.get("/", cartController.fetchCart);
router.delete("/clear", cartController.clearCart);
router.patch("/:id", cartController.updateCart);
router.delete("/:id", cartController.deleteCartItem);
module.exports = router;
