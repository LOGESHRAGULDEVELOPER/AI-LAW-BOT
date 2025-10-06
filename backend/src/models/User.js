const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, unique: true, required: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'provider', 'admin'], default: 'user', index: true },
    phone: { type: String },
    langPref: { type: String, enum: ['en', 'ta'], default: 'en' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
