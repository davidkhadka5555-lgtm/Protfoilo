// Shared setup for the admin maintenance scripts (seed, update-admin, test-login).
// Credentials come from environment variables, never from this source code.
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Load .env.local when present, so the scripts use the same settings as `npm run dev`.
const envFile = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envFile) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envFile);
}

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

// Mirrors src/lib/backend/models/Admin.ts, including the bcrypt hashing hook,
// so passwords are stored the way the login check expects.
const AdminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 255 },
    password: { type: String, required: true, select: false, minlength: 6 },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, enum: ['admin', 'superadmin'], default: 'admin' },
  },
  { timestamps: true }
);

AdminSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

function requireEnv(names) {
  const missing = names.filter((name) => !process.env[name]);
  if (missing.length > 0) {
    console.error(`Missing environment variable(s): ${missing.join(', ')}`);
    console.error('Set them in .env.local or in your shell, then run the script again.');
    process.exit(1);
  }
}

async function run(task) {
  try {
    await mongoose.connect(MONGODB_URI);
    await task();
    await mongoose.disconnect();
    process.exit(process.exitCode ?? 0);
  } catch (error) {
    console.error('Error:', error instanceof Error ? error.message : error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

module.exports = { Admin, bcrypt, requireEnv, run };
