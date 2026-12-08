import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "./db";
import User from "./models/User";

// Ported from backend/middleware/authMiddleware.js, roleMiddleware.js,
// errorMiddleware.js and the cookie/token helpers in authController.js.
// Messages, status codes and cookie options are unchanged.

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

export const signToken = (user) => jwt.sign(
  { id: user._id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
);

const json = (body, status = 200) => NextResponse.json(body, { status });

// Equivalent of Express's errorHandler: maps known error kinds to the same
// status codes and messages the Express API returned.
export const handleError = (err) => {
  let status = err.statusCode || 500;
  let message = err.message || "Server error";

  if (err.code === 11000) {
    status = 409;
    message = "An account with this email already exists";
  }
  if (err.name === "ValidationError") {
    status = 400;
  }
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid resource ID";
  }

  return json({ message }, status);
};

// Express's express.json() left req.body as {} for empty bodies; mirror
// that so the same validation messages fire.
export const readBody = async (request) => {
  const text = await request.text();
  if (!text) return {};
  return JSON.parse(text);
};

// Returns { user } on success or { response } with the exact 401 body the
// Express authenticateUser middleware sent.
export const authenticateUser = async (request) => {
  try {
    await connectDB();
    const cookieToken = request.cookies.get("token")?.value;
    const token = cookieToken || request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    if (!token) return { response: json({ message: "Authentication required" }, 401) };

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return { response: json({ message: "User no longer exists" }, 401) };

    return { user };
  } catch (error) {
    const message = error.name === "TokenExpiredError"
      ? "Your session has expired. Please log in again."
      : "Invalid authentication token";
    return { response: json({ message }, 401) };
  }
};

// Returns a 403 response when the user is not an admin, else null.
export const authorizeAdmin = (user) => {
  if (user?.role !== "admin") {
    return json({ message: "Admin access required" }, 403);
  }
  return null;
};

export { json };
