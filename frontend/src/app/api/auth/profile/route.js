import { json, authenticateUser } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

export const GET = async (request) => {
  const { user, response } = await authenticateUser(request);
  if (response) return response;
  return json({ user });
};
