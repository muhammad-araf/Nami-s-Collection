// Ported from backend/scripts/createAdmin.js — same env names, same
// behavior: promote the account if it exists, otherwise create it.
// Run from the frontend folder: npm run create-admin
// (reads .env.local when present; MONGO_URI must point at your database)
import mongoose from "mongoose";
import User from "../src/lib/models/User.js";

const run = async () => {
  try {
    if (!process.env.MONGO_URI) throw new Error("MONGO_URI is not configured");
    await mongoose.connect(process.env.MONGO_URI);
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD");
    if (ADMIN_PASSWORD.length < 8) throw new Error("ADMIN_PASSWORD must be at least 8 characters");

    const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase().trim() });
    if (existing) {
      existing.role = "admin";
      await existing.save();
      console.log("Existing account promoted to admin:", existing.email);
    } else {
      await User.create({ fullName: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "admin" });
      console.log("Admin account created:", ADMIN_EMAIL);
    }
  } finally {
    await mongoose.disconnect().catch(() => {});
    process.exit();
  }
};
run();
