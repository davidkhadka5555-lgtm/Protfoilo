// Updates the existing admin account's email, password and (optionally) name.
// Usage: set ADMIN_EMAIL, ADMIN_PASSWORD (and optionally ADMIN_NAME), then `npm run update-admin`.
const { Admin, requireEnv, run } = require('./admin-common');

requireEnv(['ADMIN_EMAIL', 'ADMIN_PASSWORD']);

run(async () => {
  const admin = await Admin.findOne({}).select('+password');
  if (!admin) {
    throw new Error('No admin found. Run `npm run seed` first.');
  }

  console.log('Current admin:', admin.email);
  admin.email = process.env.ADMIN_EMAIL;
  admin.password = process.env.ADMIN_PASSWORD;
  if (process.env.ADMIN_NAME) admin.name = process.env.ADMIN_NAME;
  await admin.save();

  console.log('Admin updated:', admin.email);
});
