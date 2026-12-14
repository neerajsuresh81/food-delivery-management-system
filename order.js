const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  user: String,
  restaurant: String,
  total: Number,
  status: String
});

module.exports = mongoose.model("Order", OrderSchema);
