import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/lib/models/User";
import { json, readBody, authenticateUser, authorizeAdmin, handleError } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const GET = async (request, { params }) => {
  const { user: actor, response } = await authenticateUser(request);
  if (response) return response;

  try {
    await connectDB();
    const { id } = await params;
    if (actor.role !== "admin" && actor._id.toString() !== id) {
      return json({ message: "You can only view your own profile" }, 403);
    }
    const user = await User.findById(id).select("-password");
    if (!user) return json({ message: "User not found" }, 404);
    return json({ user });
  } catch (error) {
    return handleError(error);
  }
};

export const PUT = async (request, { params }) => {
  const { user: actor, response } = await authenticateUser(request);
  if (response) return response;

  try {
    await connectDB();
    const { id } = await params;
    const isAdmin = actor.role === "admin";
    if (!isAdmin && actor._id.toString() !== id) {
      return json({ message: "You can only update your own profile" }, 403);
    }

    const body = await readBody(request);
    const updates = {};
    if (body.fullName?.trim()) updates.fullName = body.fullName.trim();
    if (body.email?.trim()) updates.email = body.email.toLowerCase().trim();
    if (isAdmin && ["admin", "user"].includes(body.role)) updates.role = body.role;

    if (body.password) {
      if (body.password.length < 8) return json({ message: "Password must be at least 8 characters" }, 400);
      updates.password = await bcrypt.hash(body.password, 12);
    }

    const user = await User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).select("-password");
    if (!user) return json({ message: "User not found" }, 404);
    return json({ message: "Profile updated successfully", user });
  } catch (error) {
    return handleError(error);
  }
};

export const DELETE = async (request, { params }) => {
  const { user: actor, response } = await authenticateUser(request);
  if (response) return response;
  const forbidden = authorizeAdmin(actor);
  if (forbidden) return forbidden;

  try {
    await connectDB();
    const { id } = await params;
    if (actor._id.toString() === id) {
      return json({ message: "Administrators cannot delete their own account" }, 400);
    }
    const user = await User.findByIdAndDelete(id);
    if (!user) return json({ message: "User not found" }, 404);
    return json({ message: "User deleted successfully" });
  } catch (error) {
    return handleError(error);
  }
};
