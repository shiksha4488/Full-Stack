const mongoose = require("mongoose");

const Product = mongoose.model("Product", new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, default: "" },
  emoji: { type: String, default: "📦" },
  stock: { type: Number, default: 10 },
}));

const Order = mongoose.model("Order", new mongoose.Schema({
  buyerId: String,                       // session id of the buyer
  customer: String,
  address: String,
  items: [{ productId: String, name: String, price: Number, qty: Number }],
  total: Number,
  paymentId: String,
  status: { type: String, default: "Paid" },
  createdAt: { type: Date, default: Date.now },
}));

module.exports = { Product, Order };
