import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { json } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const GET = async () => {
  try {
    await connectDB();
  } catch {
    // Report the connection state below, same response shape as Express.
  }
  return json({
    status: "ok",
    database: {
      connected: mongoose.connection.readyState === 1,
      name: mongoose.connection.name || null
    }
  });
};
