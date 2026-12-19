import { hasRedis } from "@/lib/server/redis";
import { canSubmit, saveTheory } from "@/lib/server/theory-inbox";
import { visitorId } from "@/lib/server/visitor";
import { checkTheory } from "@/lib/theory-form";

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** A reader sends a theory. It goes to the inbox; nothing is published by itself. */
export async function POST(request: Request) {
  if (!hasRedis) return fail(503, "Sending theories is switched off right now. Email us instead.");
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "Something went wrong. Try again.");
  // Hidden field people never see. Bots fill it in; pretend it worked so they don't try again.
  if (typeof body.website === "string" && body.website !== "") return Response.json({ ok: true });

  const { fields, problem } = checkTheory(body);
  if (problem) return fail(400, problem);
  try {
    if (!(await canSubmit(visitorId(request)))) return fail(429, "You've sent a lot of theories. Wait an hour and try again.");
    await saveTheory(fields);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Saving a theory failed:", (err as Error)?.message);
    return fail(502, "We couldn't save it just now. Try again in a minute.");
  }
}
