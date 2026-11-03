import { SITE } from "@/content/site";
import { TYPE_LABELS } from "@/lib/validation";

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** Sends via Resend's HTTP API. Returns { ok, skipped?, error? } — never throws. */
async function send({ to, subject, html, text, replyTo }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { ok: false, skipped: true, error: "Email provider not configured" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, html, text, reply_to: replyTo }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { ok: false, error: `Provider responded ${res.status}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.name === "TimeoutError" ? "Provider timed out" : "Network error" };
  }
}

export function notifyTeam(lead) {
  const to = process.env.NOTIFY_EMAIL;
  if (!to) return Promise.resolve({ ok: false, skipped: true, error: "NOTIFY_EMAIL not set" });
  const type = TYPE_LABELS[lead.type] || lead.type;
  const rows = [
    ["Enquiry ID", lead.enquiryId],
    ["Looking for", type],
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone / WhatsApp", lead.phone || "—"],
    ["Company", lead.company || "—"],
    ["Page", lead.source?.page || "—"],
  ];
  return send({
    to: to.split(",").map((s) => s.trim()),
    subject: `New enquiry ${lead.enquiryId} — ${type}`,
    replyTo: lead.email,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${lead.message}`,
    html: `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
      .map(([k, v]) => `<tr><td style="color:#666">${esc(k)}</td><td>${esc(v)}</td></tr>`)
      .join("")}</table><p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${esc(lead.message)}</p>`,
  });
}

export function acknowledgeVisitor(lead) {
  const first = lead.name.split(" ")[0];
  return send({
    to: [lead.email],
    subject: "We've got your message — LemontaKode",
    replyTo: process.env.NOTIFY_EMAIL?.split(",")[0]?.trim(),
    text: `Hi ${first},\n\nThanks for getting in touch. We've received your enquiry (reference ${lead.enquiryId}) and someone from our team will read it and reply to talk through what you need.\n\nThere's nothing else you need to do.\n\n— The LemontaKode team\n${SITE.url}`,
    html: `<div style="font-family:sans-serif;font-size:15px;line-height:1.6;max-width:520px"><p>Hi ${esc(first)},</p><p>Thanks for getting in touch. We've received your enquiry (reference <strong>${esc(
      lead.enquiryId
    )}</strong>) and someone from our team will read it and reply to talk through what you need.</p><p>There's nothing else you need to do.</p><p>— The LemontaKode team</p></div>`,
  });
}
