import { createHash, timingSafeEqual } from "node:crypto";
import { hasRedis } from "@/lib/server/redis";
import { deleteTheory, readInbox, tryInbox } from "@/lib/server/theory-inbox";
import { visitorId } from "@/lib/server/visitor";

const PASSWORD = process.env.THEORY_INBOX_PASSWORD;
const MIN_LENGTH = 12;

const fail = (status: number, error: string) => Response.json({ error }, { status });
const digest = (text: string) => createHash("sha256").update(text).digest();

/** Null when the password is right. */
async function refuse(request: Request): Promise<Response | null> {
  if (!hasRedis || !PASSWORD || PASSWORD.length < MIN_LENGTH) {
    return fail(503, `Set up storage, and a THEORY_INBOX_PASSWORD of at least ${MIN_LENGTH} characters, in Vercel first.`);
  }
  if (!(await tryInbox(visitorId(request)))) return fail(429, "Too many tries. Wait an hour.");
  const given = request.headers.get("authorization")?.replace(/^Bearer /, "") ?? "";
  return timingSafeEqual(digest(given), digest(encodeURIComponent(PASSWORD))) ? null : fail(401, "Wrong password.");
}

async function list() {
  return Response.json({ theories: await readInbox() }, { headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  try {
    return (await refuse(request)) ?? (await list());
  } catch (err) {
    console.error("Theory inbox failed:", (err as Error)?.message);
    return fail(502, "Storage did not answer. Try again.");
  }
}

/** Deletes one theory for good: { "id": "..." } */
export async function DELETE(request: Request) {
  try {
    const refused = await refuse(request);
    if (refused) return refused;
    const { id } = await request.json().catch(() => ({}));
    if (typeof id !== "string" || !/^[a-f0-9]{16}$/.test(id)) return fail(400, "That theory id is not right.");
    if (!(await deleteTheory(id))) return fail(404, "That theory is already gone. Reload the page.");
    return await list();
  } catch (err) {
    console.error("Theory delete failed:", (err as Error)?.message);
    return fail(502, "Storage did not answer. Try again.");
  }
}
