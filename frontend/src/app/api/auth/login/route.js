import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { json, readBody, handleError, signToken, cookieOptions } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const POST = async (request) => {
  try {
    await connectDB();
    const { email, password } = await readBody(request);
    if (!email || !password) return json({ message: "Email and password are required" }, 400);

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return json({ message: "Invalid email or password" }, 401);
    }

    const token = signToken(user);
    const response = json({
      message: "Login successful",
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, createdAt: user.createdAt }
    });
    response.cookies.set("token", token, cookieOptions);
    return response;
  } catch (error) {
    return handleError(error);
  }
};
