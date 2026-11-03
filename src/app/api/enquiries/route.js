import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { ConfigError, getDb } from "@/lib/db";
import { validateEnquiry } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { acknowledgeVisitor, notifyTeam } from "@/lib/email";

export const runtime = "nodejs";

const MIN_FILL_MS = 2500; // humans take longer than this to fill a form
const MAX_BODY = 16_000;
const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : undefined);

function makeEnquiryId() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `LK-${d}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request) {
  // 1. Basic request hygiene
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY) return NextResponse.json({ ok: false, message: "Request too large." }, { status: 413 });

  const rl = rateLimit(`enquiry:${clientIp(request)}`, { limit: 5, windowMs: 10 * 60_000 });
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, message: "You've sent a few enquiries already. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "We couldn't read that request." }, { status: 400 });
  }

  // 2. Spam traps. Respond as if it worked so bots learn nothing.
  const tooFast = typeof body.startedAt === "number" && Date.now() - body.startedAt < MIN_FILL_MS;
  if ((typeof body.website === "string" && body.website.trim() !== "") || tooFast) {
    return NextResponse.json({ ok: true, enquiryId: makeEnquiryId() });
  }

  // 3. Server-side validation (authoritative)
  const { ok, errors, data } = validateEnquiry(body);
  if (!ok) return NextResponse.json({ ok: false, message: "Please check the highlighted fields.", errors }, { status: 422 });

  // 4. Persist FIRST. Success is only reported once the lead is safely stored.
  const now = new Date();
  const lead = {
    enquiryId: makeEnquiryId(),
    ...data,
    status: "New",
    assignedTo: null,
    source: {
      page: str(body.source?.page, 300),
      referrer: str(body.source?.referrer, 300),
      utm: Object.fromEntries(
        ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
          .map((k) => [k, str(body.source?.utm?.[k], 150)])
          .filter(([, v]) => v)
      ),
    },
    notes: [],
    activity: [{ at: now, type: "created", by: "system", text: "Enquiry received" }],
    notifications: {},
    createdAt: now,
    updatedAt: now,
    lastActivityAt: now,
  };

  try {
    const db = await getDb();
    await db.collection("leads").insertOne(lead);

    // 5. Notify team + acknowledge visitor. Failures are recorded, not fatal — the lead is already saved.
    const [team, visitor] = await Promise.all([notifyTeam(lead), acknowledgeVisitor(lead)]);
    await db.collection("leads").updateOne(
      { enquiryId: lead.enquiryId },
      { $set: { notifications: { team, visitor } } }
    );
    if (!team.ok) console.error(`[enquiry ${lead.enquiryId}] team notification not sent:`, team.error);

    return NextResponse.json({ ok: true, enquiryId: lead.enquiryId });
  } catch (err) {
    console.error("[enquiry] failed to save:", err instanceof ConfigError ? err.message : err);
    return NextResponse.json(
      { ok: false, message: "We couldn't save your enquiry just now. Nothing was sent — please try again in a moment, or email us directly." },
      { status: 503 }
    );
  }
}
