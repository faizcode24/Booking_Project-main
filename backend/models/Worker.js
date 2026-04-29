const mongoose = require("mongoose");

const workerSchema = new mongoose.Schema({
  name: String,
  skill: String,
  rating: { type: Number, default: 0 },
  location: String
});

module.exports = mongoose.model("Worker", workerSchema);