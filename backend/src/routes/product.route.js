const express = require("express");
const productController = require("../controllers/product.controller");
const router = express.Router();

router.get("/", productController.fetchProducts);
router.get("/search", productController.searchProducts);
router.post("/", productController.createProduct);
router.get("/:id", productController.singleProduct);
router.patch("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

module.exports = router;
