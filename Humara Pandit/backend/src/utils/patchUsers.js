require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User.model');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  // Set name = username for any user that has no name field yet
  const users = await User.find({ $or: [{ name: { $exists: false } }, { name: null }, { name: '' }] });
  for (const u of users) {
    u.name = u.name || u.username;
    await u.save({ validateBeforeSave: false });
    console.log(`Patched: ${u.username} → name: "${u.name}"`);
  }
  if (!users.length) console.log('All users already have a name field.');
  process.exit(0);
});
