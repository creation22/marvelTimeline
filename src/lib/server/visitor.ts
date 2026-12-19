import { createHash } from "node:crypto";

/** Stands for the visitor's IP address in rate limits, without storing the address. Vercel sets the header. */
export function visitorId(request: Request): string {
  const ip = request.headers.get("x-real-ip") ?? "unknown";
  return createHash("sha256").update(`marvel-timeline:${ip}`).digest("hex").slice(0, 24);
}
