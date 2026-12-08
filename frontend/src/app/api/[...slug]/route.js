import { json } from "@/lib/apiAuth";

export const dynamic = "force-dynamic";

// Express's notFound middleware answered unknown API paths with this JSON
// body; keep the same contract for unmatched /api/* requests.
const notFound = (request) => {
  const url = request.nextUrl.pathname + request.nextUrl.search;
  return json({ message: `Not found: ${url}` }, 404);
};

export const GET = notFound;
export const POST = notFound;
export const PUT = notFound;
export const PATCH = notFound;
export const DELETE = notFound;
