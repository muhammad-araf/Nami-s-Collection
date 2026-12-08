import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { json, readBody, handleError } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const POST = async (request) => {
  try {
    await connectDB();
    const { fullName, email, password, confirmPassword } = await readBody(request);
    if (!fullName?.trim()) return json({ message: "Full name is required" }, 400);
    if (!email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return json({ message: "Enter a valid email address" }, 400);
    if (!password || password.length < 8) return json({ message: "Password must be at least 8 characters" }, 400);
    if (password !== confirmPassword) return json({ message: "Passwords do not match" }, 400);

    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) return json({ message: "An account with this email already exists" }, 409);

    const user = await User.create({ fullName: fullName.trim(), email, password, role: "user" });
    return json({
      message: "Registration successful. Please log in.",
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
    }, 201);
  } catch (error) {
    return handleError(error);
  }
};
