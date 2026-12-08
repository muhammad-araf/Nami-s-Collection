import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { json, authenticateUser, authorizeAdmin, handleError } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const GET = async (request) => {
  const { user, response } = await authenticateUser(request);
  if (response) return response;
  const forbidden = authorizeAdmin(user);
  if (forbidden) return forbidden;

  try {
    await connectDB();
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    return json({ users, count: users.length });
  } catch (error) {
    return handleError(error);
  }
};
