// src/utils/seedAdmin.js
// Run once to create the initial admin user in MongoDB
// Usage: node src/utils/seedAdmin.js

require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User.model");
const connectDB = require("../config/db");

const users = [
  {
    name: "Super Admin",
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "admin123",
    role: "admin",
  },
  {
    name: "Demo Astrologer",
    username: "astrologer1",
    password: "astro123",
    role: "astrologer",
  },
  {
    name: "Demo Manager",
    username: "manager1",
    password: "manager123",
    role: "manager",
  },
];

const seedAdmin = async () => {
  await connectDB();

  for (const u of users) {
    const existing = await User.findOne({ username: u.username });
    if (existing) {
      console.log(`⚠️  User "${u.username}" already exists. Skipping.`);
      continue;
    }
    await User.create(u);
    console.log(`✅ Created ${u.role}: ${u.username} / ${u.password}`);
  }

  console.log("\n📋 Demo Credentials:");
  console.log("   Admin     → admin / admin123");
  console.log("   Astrologer→ astrologer1 / astro123");
  console.log("   Manager   → manager1 / manager123");

  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
