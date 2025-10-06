const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema(
  {
    serviceRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true, index: true },
    userRef: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    providerRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider', required: true, index: true },
    startTime: { type: Date, required: true, index: true },
    endTime: { type: Date, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled', 'refunded'], default: 'pending', index: true },
    paymentInfo: {
      method: { type: String },
      status: { type: String },
      transactionId: { type: String }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', BookingSchema);
