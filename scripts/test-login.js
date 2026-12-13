// Checks whether ADMIN_EMAIL / ADMIN_PASSWORD would be accepted by the /admin login.
// Usage: set ADMIN_EMAIL and ADMIN_PASSWORD, then `npm run test-login`.
const { Admin, bcrypt, requireEnv, run } = require('./admin-common');

requireEnv(['ADMIN_EMAIL', 'ADMIN_PASSWORD']);

run(async () => {
  const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
  const admin = await Admin.findOne({ email }).select('+password');

  if (!admin) {
    console.log(`No admin with the email ${email}. Run \`npm run seed\` or \`npm run update-admin\`.`);
    process.exitCode = 1;
    return;
  }

  const isMatch = await bcrypt.compare(process.env.ADMIN_PASSWORD, admin.password);
  if (isMatch) {
    console.log('Login would succeed: the password matches.');
  } else {
    console.log('Login would fail: the password does not match. Run `npm run update-admin` to reset it.');
    process.exitCode = 1;
  }
});
