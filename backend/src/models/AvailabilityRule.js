const mongoose = require('mongoose');

const AvailabilityRuleSchema = new mongoose.Schema(
  {
    weekday: { type: Number, min: 0, max: 6, required: true },
    startTime: { type: String, required: true }, // HH:mm
    endTime: { type: String, required: true },   // HH:mm
    slotDuration: { type: Number, required: true } // minutes
  },
  { _id: false }
);

module.exports = AvailabilityRuleSchema;
