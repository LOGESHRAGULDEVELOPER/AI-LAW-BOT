const mongoose = require('mongoose');
const AvailabilityRuleSchema = require('./AvailabilityRule');

const ProviderSchema = new mongoose.Schema(
  {
    userRef: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    businessName: { type: String, required: true },
    category: { type: String, index: true },
    services: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
    availabilityRules: [AvailabilityRuleSchema],
    verified: { type: Boolean, default: false },
    meta: {
      address: String,
      desc: String,
      images: [String]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Provider', ProviderSchema);
