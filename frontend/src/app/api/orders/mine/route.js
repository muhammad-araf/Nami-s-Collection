import { connectDB } from "@/lib/db";
import Order from "@/lib/models/Order";
import { json, authenticateUser, handleError } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const GET = async (request) => {
  const { user, response } = await authenticateUser(request);
  if (response) return response;

  try {
    await connectDB();
    const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 });
    return json({ orders });
  } catch (error) {
    return handleError(error);
  }
};
