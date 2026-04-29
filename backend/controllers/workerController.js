const Worker = require("../models/Worker");
const Availability = require("../models/Availability");

exports.getWorkers = async (req, res) => {
  const workers = await Worker.find();
  res.json(workers);
};

exports.getWorkerSlots = async (req, res) => {
  const { workerId } = req.params;

  const slots = await Availability.find({
    workerId,
    isBooked: false
  });

  res.json(slots);
};