const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  address: {
    first: { type: String },
    last: { type: String },
    phone: { type: String },
    street: { type: String },
    city: { type: String },
    zip: { type: String },
  },
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
