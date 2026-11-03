import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { ENQUIRY_TYPES, LEAD_STATUSES } from "@/content/site";
import { TYPE_LABELS } from "@/lib/validation";

export const dynamic = "force-dynamic";

const FOLLOW_UP_MS = 48 * 3600 * 1000;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const fmt = (d) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(d));

const STATUS_STYLE = {
  New: "bg-accent text-ink",
  Contacted: "bg-[#e8e4d6] text-ink",
  Qualified: "bg-[#dfe9e1] text-[#1b4d32]",
  "Proposal Sent": "bg-[#e3e6f0] text-[#26356b]",
  Converted: "bg-ink text-canvas",
  Lost: "bg-[#ece9e2] text-muted",
};

export default async function LeadsPage({ searchParams }) {
  if (!(await getSession())) redirect("/admin/login");
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const status = LEAD_STATUSES.includes(sp.status) ? sp.status : "";
  const type = ENQUIRY_TYPES.some((t) => t.value === sp.type) ? sp.type : "";
  const followUp = sp.followup === "1";

  let leads = [];
  let counts = {};
  let dbError = null;
  try {
    const db = await getDb();
    const col = db.collection("leads");
    const filter = {};
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (followUp) {
      filter.status = { $in: ["New", "Contacted"] };
      filter.lastActivityAt = { $lt: new Date(Date.now() - FOLLOW_UP_MS) };
    }
    if (q) {
      const re = new RegExp(esc(q), "i");
      filter.$or = [{ name: re }, { email: re }, { company: re }, { enquiryId: re }, { message: re }];
    }
    leads = await col.find(filter, { projection: { message: 0, notes: 0, activity: 0 } }).sort({ createdAt: -1 }).limit(200).toArray();
    const agg = await col.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]).toArray();
    counts = Object.fromEntries(agg.map((a) => [a._id, a.n]));
  } catch (err) {
    dbError = err.message?.includes("MONGODB_URI") ? "MONGODB_URI is not set. Add it to .env.local to see leads." : "Couldn't reach the database. Check MONGODB_URI and network access.";
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const href = (patch) => {
    const p = new URLSearchParams({ ...(q && { q }), ...(status && { status }), ...(type && { type }), ...(followUp && { followup: "1" }), ...patch });
    for (const [k, v] of [...p]) if (!v) p.delete(k);
    return `/admin${p.size ? `?${p}` : ""}`;
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display-m">Enquiries</h1>
          <p className="mt-1 text-[0.92rem] text-muted">{total} total{leads.length ? ` · showing ${leads.length}` : ""}</p>
        </div>
        <Link href={href({ followup: followUp ? "" : "1", status: "" })} className={`btn !min-h-10 !px-4 !text-[0.85rem] ${followUp ? "" : "btn-ghost"}`}>
          {followUp ? "Showing: needs follow-up ✕" : "Needs follow-up"}
        </Link>
      </div>

      {dbError && <p role="alert" className="mt-6 border border-danger/40 bg-[#fdf1f0] p-4 text-[0.92rem] text-danger">{dbError}</p>}

      <nav aria-label="Status" className="mt-6 flex flex-wrap gap-2">
        <Link href={href({ status: "" })} aria-current={!status ? "true" : undefined} className={`rounded-full border px-3.5 py-1.5 text-[0.85rem] ${!status ? "border-ink bg-ink text-canvas" : "border-line-strong bg-canvas hover:border-ink"}`}>
          All <span className="opacity-60">{total}</span>
        </Link>
        {LEAD_STATUSES.map((s) => (
          <Link key={s} href={href({ status: s, followup: "" })} aria-current={status === s ? "true" : undefined} className={`rounded-full border px-3.5 py-1.5 text-[0.85rem] ${status === s ? "border-ink bg-ink text-canvas" : "border-line-strong bg-canvas hover:border-ink"}`}>
            {s} <span className="opacity-60">{counts[s] || 0}</span>
          </Link>
        ))}
      </nav>

      <form className="mt-4 flex flex-wrap gap-3" role="search">
        <input type="search" name="q" defaultValue={q} placeholder="Search name, email, company, message, ID" aria-label="Search enquiries" className="field !min-h-10 max-w-sm flex-1" />
        <select name="type" defaultValue={type} aria-label="Enquiry category" className="field !min-h-10 w-auto">
          <option value="">All categories</option>
          {ENQUIRY_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        {status && <input type="hidden" name="status" value={status} />}
        <button className="btn !min-h-10 !px-5">Search</button>
      </form>

      <div className="mt-6 overflow-x-auto border border-line-strong bg-canvas">
        {leads.length === 0 && !dbError ? (
          <p className="p-10 text-center text-muted">{q || status || type || followUp ? "No enquiries match those filters." : "No enquiries yet. They'll appear here as soon as someone submits the form."}</p>
        ) : (
          <table className="w-full min-w-[56rem] text-left text-[0.9rem]">
            <thead className="border-b border-line-strong text-[0.72rem] uppercase tracking-wider text-muted">
              <tr>
                {["Enquiry", "Looking for", "Source", "Status", "Owner", "Submitted", "Last activity"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {leads.map((l) => {
                const stale = ["New", "Contacted"].includes(l.status) && Date.now() - new Date(l.lastActivityAt).getTime() > FOLLOW_UP_MS;
                return (
                  <tr key={String(l._id)} className="hover:bg-surface">
                    <td className="px-4 py-3.5">
                      <Link href={`/admin/leads/${l._id}`} className="font-medium hover:underline">{l.name}</Link>
                      <div className="text-[0.82rem] text-muted">{l.email}{l.company ? ` · ${l.company}` : ""}</div>
                    </td>
                    <td className="px-4 py-3.5 text-ink-soft">{TYPE_LABELS[l.type] || l.type}</td>
                    <td className="px-4 py-3.5 text-muted">{l.source?.utm?.utm_source || (l.source?.referrer ? new URL(l.source.referrer, "http://x").hostname : "Direct")}</td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[0.78rem] font-medium ${STATUS_STYLE[l.status]}`}>{l.status}</span>
                      {stale && <span className="ml-2 text-[0.75rem] font-medium text-danger">Follow up</span>}
                    </td>
                    <td className="px-4 py-3.5 text-muted">{l.assignedTo || "—"}</td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-muted">{fmt(l.createdAt)}</td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-muted">{fmt(l.lastActivityAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
