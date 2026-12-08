import mongoose from "mongoose";

// Serverless-safe connection: cache the connection promise on the global
// object so hot reloads and concurrent route handlers share one connection
// instead of opening a new one per request.
const cached = globalThis.mongooseCache ?? (globalThis.mongooseCache = { conn: null, promise: null });

export const connectDB = async () => {
  if (cached.conn) return cached.conn;
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured");
  }
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI).then((m) => {
      console.log(`MongoDB connected: ${mongoose.connection.host}`);
      return m;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
};
