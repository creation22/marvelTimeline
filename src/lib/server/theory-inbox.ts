import { randomBytes } from "node:crypto";
import { getCatalogItem } from "@/lib/data";
import { redis } from "@/lib/server/redis";
import type { StoredTheory, TheoryFields } from "@/lib/theory-form";

/**
 * Theories readers send in, kept in Upstash Redis until we read them at /fan-theories/inbox.
 * One list, newest first. Nothing here is shown on the site by itself.
 */
const INBOX = "theories:inbox";
/** The list never grows past this, so a flood can't fill the store. */
const KEEP = 2000;
const PER_VISITOR_PER_HOUR = 5;
const PER_DAY = 500;

/** Counts one try and says whether it is still under the limit. */
async function underLimit(key: string, limit: number, seconds: number): Promise<boolean> {
  const [count] = await redis(["INCR", key], ["EXPIRE", key, seconds, "NX"]);
  return Number(count) <= limit;
}

export async function canSubmit(visitor: string): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  return (
    (await underLimit(`theories:rate:${visitor}`, PER_VISITOR_PER_HOUR, 3600)) &&
    (await underLimit(`theories:day:${day}`, PER_DAY, 86400))
  );
}

export async function tryInbox(visitor: string): Promise<boolean> {
  return underLimit(`theories:inbox-tries:${visitor}`, 60, 3600);
}

export async function saveTheory(fields: TheoryFields): Promise<void> {
  const theory: StoredTheory = {
    ...fields,
    // Only titles we have a page for, so a published theory always gets its poster
    about: getCatalogItem(fields.about) ? fields.about : "",
    id: randomBytes(8).toString("hex"),
    at: Date.now(),
  };
  await redis(["LPUSH", INBOX, JSON.stringify(theory)], ["LTRIM", INBOX, 0, KEEP - 1]);
}

async function readRaw(): Promise<string[]> {
  const [items] = await redis(["LRANGE", INBOX, 0, KEEP - 1]);
  return Array.isArray(items) ? items.map(String) : [];
}

export async function readInbox(): Promise<StoredTheory[]> {
  return (await readRaw()).flatMap((item) => {
    try {
      return [JSON.parse(item) as StoredTheory];
    } catch {
      return [];
    }
  });
}

/** Removes one theory for good. False when it was already gone. */
export async function deleteTheory(id: string): Promise<boolean> {
  const item = (await readRaw()).find((raw) => raw.includes(`"id":"${id}"`));
  if (!item) return false;
  const [removed] = await redis(["LREM", INBOX, 1, item]);
  return Number(removed) > 0;
}
