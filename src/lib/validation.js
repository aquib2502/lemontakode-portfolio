import { ENQUIRY_TYPES } from "@/content/site";

const TYPE_VALUES = ENQUIRY_TYPES.map((t) => t.value);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

/**
 * Single source of truth for enquiry rules. Used by the API route (authoritative)
 * and the form (for instant feedback). Pure function — no server-only imports.
 */
export function validateEnquiry(input = {}) {
  const errors = {};
  const data = {
    type: clean(input.type, 60),
    name: clean(input.name, 100),
    email: clean(input.email, 200).toLowerCase(),
    phone: clean(input.phone, 30),
    company: clean(input.company, 120),
    message: typeof input.message === "string" ? input.message.replace(/\u0000/g, "").trim().slice(0, 3000) : "",
  };

  if (!TYPE_VALUES.includes(data.type)) errors.type = "Please choose what you are looking for.";
  if (data.name.length < 2) errors.name = "Please tell us your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Enter an email address we can reply to, like name@example.com.";
  if (data.phone && !/^[+()\d\s.-]{7,25}$/.test(data.phone)) errors.phone = "That phone number doesn't look right. Use digits, spaces or +.";
  if (data.message.length < 10) errors.message = "Tell us a little more — a sentence or two is enough.";
  if (input.consent !== true) errors.consent = "Please confirm you are happy for us to use your details to reply.";

  return { ok: Object.keys(errors).length === 0, errors, data };
}

export const TYPE_LABELS = Object.fromEntries(ENQUIRY_TYPES.map((t) => [t.value, t.label]));
