require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

async function seed() {
  await mongoose.connect(process.env.DB_URI);
  const email = 'logeshragul6@gmail.com';
  const existing = await User.findOne({ email });
  const initialPassword = 'TempPass@2025';
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }
  const hash = await bcrypt.hash(initialPassword, 12);
  const admin = new User({ name: 'Seed Admin', email, passwordHash: hash, role: 'admin' });
  await admin.save();
  console.log('Admin created:', { email, initialPassword });
  process.exit(0);
}

seed().catch((err) => { console.error(err); process.exit(1); });
