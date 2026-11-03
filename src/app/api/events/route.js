import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { clientIp, rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

// Aggregate, non-identifying events only. Anything not on this list is dropped.
const ALLOWED = new Set([
  "cta_click",
  "project_click",
  "portfolio_filter",
  "contact_view",
  "enquiry_start",
  "enquiry_step",
  "enquiry_success",
  "enquiry_error",
  "validation_error",
]);

const short = (v) => (typeof v === "string" ? v.slice(0, 120) : typeof v === "number" ? v : undefined);

export async function POST(request) {
  if (!rateLimit(`events:${clientIp(request)}`, { limit: 120, windowMs: 60_000 }).ok) return new NextResponse(null, { status: 204 });
  try {
    const body = await request.json();
    if (!ALLOWED.has(body?.event)) return new NextResponse(null, { status: 204 });
    const props = Object.fromEntries(
      Object.entries(body.props || {})
        .slice(0, 6)
        .map(([k, v]) => [k.slice(0, 30), short(v)])
        .filter(([, v]) => v !== undefined)
    );
    const db = await getDb();
    await db.collection("events").insertOne({ event: body.event, props, path: short(body.path), at: new Date() });
  } catch {
    /* tracking must never produce errors for the visitor */
  }
  return new NextResponse(null, { status: 204 });
}
