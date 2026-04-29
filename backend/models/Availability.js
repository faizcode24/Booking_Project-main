const mongoose = require("mongoose");

const availabilitySchema = new mongoose.Schema({
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Worker"
  },
  date: String,
  startTime: String,
  endTime: String,
  isBooked: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Availability", availabilitySchema);