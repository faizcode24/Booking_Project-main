const Availability = require("../models/Availability");
const Booking = require("../models/Booking");

exports.bookSlot = async (req, res) => {
  try {
    const { userId, workerId, slotId } = req.body;

    // 🔒 Atomic booking operation
    const slot = await Availability.findOneAndUpdate(
      { _id: slotId, isBooked: false },
      { isBooked: true },
      { new: true }
    );

    if (!slot) {
      return res.status(400).json({
        message: "Slot already booked"
      });
    }

    const booking = await Booking.create({
      userId,
      workerId,
      slotId
    });

    res.json({
      message: "Booking successful",
      booking
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};