import { json, cookieOptions } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const POST = async () => {
  const response = json({ message: "Logged out successfully" });
  // Same clearing options as Express's res.clearCookie call.
  response.cookies.set("token", "", {
    httpOnly: true,
    sameSite: cookieOptions.sameSite,
    secure: cookieOptions.secure,
    maxAge: 0
  });
  return response;
};
