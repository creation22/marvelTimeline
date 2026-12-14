/**
 * Total visitors, read from Vercel Web Analytics. The token stays on the server.
 * Needs VERCEL_ANALYTICS_TOKEN; without it, or if Vercel fails, the count is null
 * and the site shows nothing rather than a wrong number.
 */
const COUNT_URL =
  "https://api.vercel.com/v1/query/web-analytics/visits/count?projectId=marveltimeline&slug=creation22s-projects";

async function totalVisitors(): Promise<number | null> {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  if (!token) {
    // A stand-in, so the label can be seen while developing. Never on the real site.
    return process.env.NODE_ENV === "development" ? 12345 : null;
  }
  try {
    const res = await fetch(COUNT_URL, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.error(`Visitor count: Vercel answered ${res.status}`);
      return null;
    }
    const visitors: unknown = (await res.json())?.data?.visitors;
    return typeof visitors === "number" && visitors > 0 ? visitors : null;
  } catch (err) {
    console.error("Visitor count failed:", (err as Error)?.name);
    return null;
  }
}

export const dynamic = "force-dynamic";

export async function GET() {
  const visitors = await totalVisitors();
  // Vercel's edge keeps the answer, so the API is asked about once an hour
  const cache = visitors === null ? "s-maxage=60" : "s-maxage=3600, stale-while-revalidate=86400";
  return Response.json({ visitors }, { headers: { "Cache-Control": `public, max-age=0, ${cache}` } });
}
