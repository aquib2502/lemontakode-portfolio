// Usage: node scripts/hash-password.mjs "<password>" [email] [role]
// Prints an entry to paste into ADMIN_USERS in .env.local  (entries are comma-separated)
import { randomBytes, scryptSync } from "node:crypto";

const [password, email = "you@example.com", role = "admin"] = process.argv.slice(2);
if (!password) {
  console.error('Usage: node scripts/hash-password.mjs "<password>" [email] [role: admin|viewer]');
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
console.log(`${email}|${role}|${salt}:${scryptSync(password, salt, 64).toString("hex")}`);
