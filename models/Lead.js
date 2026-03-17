const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
  name: String,
  email: String,
  phone: String,
  status: { type: String, default: "New" },
  source: String,
  notes: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Lead", leadSchema);
