import "server-only";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "lk_session";
const MAX_AGE = 60 * 60 * 8; // 8 hours

// ADMIN_USERS="email|role|salt:hash,email2|role2|salt:hash"  (role: admin | viewer)
// Generate an entry with:  node scripts/hash-password.mjs
function users() {
  return (process.env.ADMIN_USERS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((entry) => {
      const [email, role, secret] = entry.split("|");
      const [salt, hash] = (secret || "").split(":");
      return { email: email?.toLowerCase(), role: role === "admin" ? "admin" : "viewer", salt, hash };
    })
    .filter((u) => u.email && u.salt && u.hash);
}

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET must be set to a random string of at least 32 characters");
  return s;
}

const sign = (payload) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function verifyCredentials(email, password) {
  const user = users().find((u) => u.email === String(email).trim().toLowerCase());
  // Always run scrypt so response time doesn't reveal whether the account exists.
  const salt = user?.salt || "00";
  const derived = scryptSync(String(password), salt, 64);
  if (!user) return null;
  const expected = Buffer.from(user.hash, "hex");
  if (expected.length !== derived.length || !timingSafeEqual(expected, derived)) return null;
  return { email: user.email, role: user.role };
}

export function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export async function createSession(user) {
  const payload = Buffer.from(JSON.stringify({ email: user.email, role: user.role, exp: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  const jar = await cookies();
  jar.set(SESSION_COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Returns { email, role } or null. This is the real authorization check (the proxy only does an optimistic redirect). */
export async function getSession() {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const [payload, sig] = raw.split(".");
  if (!payload || !sig) return null;
  try {
    const expected = Buffer.from(sign(payload));
    const given = Buffer.from(sig);
    if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (!data.exp || data.exp < Date.now()) return null;
    return { email: data.email, role: data.role };
  } catch {
    return null;
  }
}
