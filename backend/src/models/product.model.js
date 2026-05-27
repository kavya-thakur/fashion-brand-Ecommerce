const { default: mongoose } = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      trim: true,
    },

    gender: {
      type: String,
      lowercase: true,
    },

    rating: {
      type: Number,
      default: 0,
    },

    category: {
      type: String,
      lowercase: true,
    },
  },
  {
    timestamps: true,
  },
);

// INDEXES
productSchema.index({
  gender: 1,
  category: 1,
  price: 1,
});

const productModel = mongoose.model("product", productSchema);

module.exports = productModel;
