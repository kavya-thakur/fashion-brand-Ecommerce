const { default: mongoose } = require("mongoose");

const productSchema = mongoose.Schema({
  title: String,
  price: Number,
  image: String,
  description: String,
  gender: String,
  rating: Number,
  category: String,
});

const productModel = mongoose.model("product", productSchema);
module.exports = productModel;
