/**
 * Upstash Redis over HTTPS. Vercel's Upstash integration sets the first pair of
 * names, Upstash's own setup page gives the second.
 */
const REST_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REST_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasRedis = Boolean(REST_URL && REST_TOKEN);

type Command = (string | number)[];
type Reply = { result?: unknown; error?: string };

/** Runs the commands in order and gives back their results. Throws if any of them failed. */
export async function redis(...commands: Command[]): Promise<unknown[]> {
  if (!REST_URL || !REST_TOKEN) throw new Error("Redis is not set up");
  const res = await fetch(`${REST_URL.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${REST_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Redis answered ${res.status}`);
  const replies = (await res.json()) as Reply[];
  return replies.map((reply) => {
    if (reply.error) throw new Error(`Redis: ${reply.error}`);
    return reply.result;
  });
}

export async function evalScript(script: string, keys: string[], args: (string | number)[]): Promise<unknown> {
  const [result] = await redis(["EVAL", script, keys.length, ...keys, ...args]);
  return result;
}

/** HGETALL comes back as [field, value, field, value]. Null when there is no such hash. */
export function toHash(reply: unknown): Record<string, string> | null {
  if (!Array.isArray(reply) || reply.length === 0) return null;
  const hash: Record<string, string> = {};
  for (let i = 0; i + 1 < reply.length; i += 2) hash[String(reply[i])] = String(reply[i + 1]);
  return hash;
}
