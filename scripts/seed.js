// Creates the first admin account for /admin.
// Usage: set ADMIN_EMAIL, ADMIN_PASSWORD (and optionally ADMIN_NAME), then `npm run seed`.
// It never deletes data. If an admin already exists, use `npm run update-admin`.
const { Admin, requireEnv, run } = require('./admin-common');

requireEnv(['ADMIN_EMAIL', 'ADMIN_PASSWORD']);

run(async () => {
  const existing = await Admin.countDocuments();
  if (existing > 0) {
    console.log('An admin account already exists. Use `npm run update-admin` to change it.');
    return;
  }

  const admin = await Admin.create({
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    name: process.env.ADMIN_NAME || 'David',
    role: 'superadmin',
  });
  console.log('Admin created:', admin.email);
});
