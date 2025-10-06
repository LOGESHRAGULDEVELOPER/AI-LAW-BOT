const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema(
  {
    providerRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider', required: true, index: true },
    name: { type: String, required: true },
    duration: { type: Number, required: true }, // minutes
    price: { type: Number, required: true } // smallest currency unit
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model('Service', ServiceSchema);
