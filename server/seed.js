'use strict';

/**
 * Database Seeder — run once to bootstrap test users and categories.
 * Usage: node seed.js
 *
 * Creates:
 *   - admin@test.com   / password123  (admin)
 *   - manager@test.com / password123  (manager)
 *   - employee@test.com/ password123  (employee)
 *   - 3 expense categories
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/secure-expense-app';

const userSchema = new mongoose.Schema({
  email: String,
  passwordHash: String,
  role: String,
}, { timestamps: true });

const categorySchema = new mongoose.Schema({
  name: String,
  description: String,
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Category = mongoose.model('Category', categorySchema);

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing seed data
  await User.deleteMany({ email: { $in: ['admin@test.com', 'manager@test.com', 'employee@test.com'] } });
  await Category.deleteMany({ name: { $in: ['Travel', 'Meals & Entertainment', 'Office Supplies'] } });

  const salt = await bcrypt.genSalt(12);
  const hash = await bcrypt.hash('password123', salt);

  await User.insertMany([
    { email: 'admin@test.com', passwordHash: hash, role: 'admin' },
    { email: 'manager@test.com', passwordHash: hash, role: 'manager' },
    { email: 'employee@test.com', passwordHash: hash, role: 'employee' },
  ]);

  await Category.insertMany([
    { name: 'Travel', description: 'Flights, hotels, and transportation.' },
    { name: 'Meals & Entertainment', description: 'Business meals and client entertainment.' },
    { name: 'Office Supplies', description: 'Stationery, equipment, and office materials.' },
  ]);

  console.log('✅ Seeded: 3 users + 3 categories');
  console.log('   admin@test.com / password123 → Admin');
  console.log('   manager@test.com / password123 → Manager');
  console.log('   employee@test.com / password123 → Employee');

  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
