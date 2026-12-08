// Local demo mode, equivalent to the old backend's dev:local: starts an
// in-memory MongoDB, seeds an admin when ADMIN_* env vars are set, then
// runs `next dev`. Data is discarded when the process stops.
//   ADMIN_NAME=Administrator ADMIN_EMAIL=admin@example.com \
//   ADMIN_PASSWORD=admin12345 npm run dev:local
import { spawn } from "node:child_process";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import User from "../src/lib/models/User.js";

const mongo = await MongoMemoryServer.create();
const uri = mongo.getUri();
console.log(`In-memory MongoDB: ${uri}`);

if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
  await mongoose.connect(uri);
  const existing = await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase().trim() });
  if (!existing) {
    await User.create({
      fullName: process.env.ADMIN_NAME || "Administrator",
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "admin"
    });
    console.log("Admin account created:", process.env.ADMIN_EMAIL);
  }
  await mongoose.disconnect();
}

const child = spawn("npx", ["next", "dev"], {
  stdio: "inherit",
  env: {
    ...process.env,
    MONGO_URI: uri,
    JWT_SECRET: process.env.JWT_SECRET || "local-demo-secret-change-me",
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d"
  }
});

const stop = async () => {
  child.kill("SIGTERM");
  await mongo.stop().catch(() => {});
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
child.on("exit", async (code) => {
  await mongo.stop().catch(() => {});
  process.exit(code ?? 0);
});
