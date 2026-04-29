const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Worker"
  },
  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Availability"
  },
  status: {
    type: String,
    default: "confirmed"
  }
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);