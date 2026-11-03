"use server";

import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSession, destroySession, getSession, verifyCredentials } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";
import { headers } from "next/headers";
import { LEAD_STATUSES } from "@/content/site";

export async function login(_prev, formData) {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "local").split(",")[0].trim();
  if (!rateLimit(`login:${ip}`, { limit: 8, windowMs: 15 * 60_000 }).ok) {
    return { error: "Too many attempts. Please wait a few minutes." };
  }
  let user;
  try {
    user = verifyCredentials(formData.get("email") || "", formData.get("password") || "");
  } catch (err) {
    console.error("[admin login]", err.message);
    return { error: "The dashboard isn't configured yet. Check SESSION_SECRET and ADMIN_USERS." };
  }
  if (!user) return { error: "That email and password don't match." };
  await createSession(user);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (session.role !== "admin") throw new Error("Your account is read-only.");
  return session;
}

async function mutate(id, set, activity, extra = {}) {
  const session = await requireAdmin();
  const now = new Date();
  const db = await getDb();
  await db.collection("leads").updateOne(
    { _id: new ObjectId(id) },
    {
      $set: { ...set, updatedAt: now, lastActivityAt: now },
      $push: { activity: { at: now, by: session.email, ...activity }, ...extra },
    }
  );
  revalidatePath(`/admin/leads/${id}`);
  revalidatePath("/admin");
}

export async function updateStatus(id, formData) {
  const status = formData.get("status");
  if (!LEAD_STATUSES.includes(status)) return;
  await mutate(id, { status }, { type: "status", text: `Status changed to ${status}` });
}

export async function assignLead(id, formData) {
  const owner = String(formData.get("assignedTo") || "").trim().slice(0, 100);
  await mutate(id, { assignedTo: owner || null }, { type: "assign", text: owner ? `Assigned to ${owner}` : "Unassigned" });
}

export async function addNote(id, formData) {
  const text = String(formData.get("note") || "").trim().slice(0, 2000);
  if (!text) return;
  const session = await getSession();
  await mutate(id, {}, { type: "note", text: "Added a note" }, { notes: { at: new Date(), by: session?.email, text } });
}
