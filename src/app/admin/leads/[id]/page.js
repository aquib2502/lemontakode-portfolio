import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ObjectId } from "mongodb";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { LEAD_STATUSES } from "@/content/site";
import { TYPE_LABELS } from "@/lib/validation";
import { addNote, assignLead, updateStatus } from "../../actions";

export const dynamic = "force-dynamic";
const fmt = (d) => new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(d));

export default async function LeadPage({ params }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  const { id } = await params;
  if (!ObjectId.isValid(id)) notFound();

  const db = await getDb();
  const lead = await db.collection("leads").findOne({ _id: new ObjectId(id) });
  if (!lead) notFound();
  const canEdit = session.role === "admin";
  const timeline = [...(lead.activity || [])].reverse();

  return (
    <div>
      <Link href="/admin" className="link-u text-[0.9rem] text-muted">← All enquiries</Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display-m">{lead.name}</h1>
          <p className="mt-1 font-mono text-[0.8rem] text-muted">{lead.enquiryId} · {fmt(lead.createdAt)}</p>
        </div>
        <a href={`mailto:${lead.email}`} className="btn !min-h-10 !px-5">Reply by email</a>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <section className="border border-line-strong bg-canvas p-6">
            <p className="eyebrow">{TYPE_LABELS[lead.type] || lead.type}</p>
            <p className="mt-4 whitespace-pre-wrap text-[1.02rem]">{lead.message}</p>
          </section>

          <section className="border border-line-strong bg-canvas p-6">
            <h2 className="text-[1.05rem] font-semibold tracking-normal">Notes</h2>
            {canEdit && (
              <form action={addNote.bind(null, id)} className="mt-4 space-y-3">
                <label htmlFor="note" className="sr-only">Add an internal note</label>
                <textarea id="note" name="note" rows={3} required maxLength={2000} placeholder="Internal note — what was discussed, next step…" className="field" />
                <button className="btn !min-h-10 !px-5">Add note</button>
              </form>
            )}
            <ul className="mt-6 space-y-4">
              {(lead.notes || []).length === 0 && <li className="text-[0.92rem] text-muted">No notes yet.</li>}
              {[...(lead.notes || [])].reverse().map((n, i) => (
                <li key={i} className="border-l-2 border-accent pl-4">
                  <p className="whitespace-pre-wrap text-[0.95rem]">{n.text}</p>
                  <p className="mt-1 text-[0.78rem] text-muted">{n.by} · {fmt(n.at)}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-line-strong bg-canvas p-6">
            <h2 className="text-[1.05rem] font-semibold tracking-normal">Follow-up history</h2>
            <ol className="mt-4 space-y-3 text-[0.9rem]">
              {timeline.map((a, i) => (
                <li key={i} className="flex gap-4">
                  <span className="w-36 shrink-0 text-muted">{fmt(a.at)}</span>
                  <span>{a.text} <span className="text-muted">· {a.by}</span></span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <section className="border border-line-strong bg-canvas p-6">
            <h2 className="text-[1.05rem] font-semibold tracking-normal">Status</h2>
            <form action={updateStatus.bind(null, id)} className="mt-4 flex gap-2">
              <label htmlFor="status" className="sr-only">Status</label>
              <select id="status" name="status" defaultValue={lead.status} disabled={!canEdit} className="field !min-h-10">
                {LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              {canEdit && <button className="btn !min-h-10 !px-4">Save</button>}
            </form>
            <h2 className="mt-6 text-[1.05rem] font-semibold tracking-normal">Owner</h2>
            <form action={assignLead.bind(null, id)} className="mt-4 flex gap-2">
              <label htmlFor="assignedTo" className="sr-only">Assigned team member</label>
              <input id="assignedTo" name="assignedTo" defaultValue={lead.assignedTo || ""} disabled={!canEdit} maxLength={100} placeholder="Team member" className="field !min-h-10" />
              {canEdit && <button className="btn btn-ghost !min-h-10 !px-4">Assign</button>}
            </form>
            {!canEdit && <p className="mt-4 text-[0.82rem] text-muted">Your account is read-only.</p>}
          </section>

          <section className="border border-line-strong bg-canvas p-6 text-[0.9rem]">
            <h2 className="text-[1.05rem] font-semibold tracking-normal">Contact</h2>
            <dl className="mt-4 space-y-3">
              <div><dt className="eyebrow">Email</dt><dd><a className="link-u" href={`mailto:${lead.email}`}>{lead.email}</a></dd></div>
              {lead.phone && <div><dt className="eyebrow">Phone</dt><dd><a className="link-u" href={`tel:${lead.phone.replace(/\s/g, "")}`}>{lead.phone}</a></dd></div>}
              {lead.company && <div><dt className="eyebrow">Company</dt><dd>{lead.company}</dd></div>}
            </dl>
          </section>

          <section className="border border-line-strong bg-canvas p-6 text-[0.9rem]">
            <h2 className="text-[1.05rem] font-semibold tracking-normal">Source</h2>
            <dl className="mt-4 space-y-3 break-words">
              <div><dt className="eyebrow">Page</dt><dd>{lead.source?.page || "—"}</dd></div>
              <div><dt className="eyebrow">Referrer</dt><dd>{lead.source?.referrer || "Direct"}</dd></div>
              {Object.entries(lead.source?.utm || {}).map(([k, v]) => <div key={k}><dt className="eyebrow">{k}</dt><dd>{v}</dd></div>)}
              <div><dt className="eyebrow">Team email</dt><dd>{lead.notifications?.team?.ok ? "Sent" : `Not sent${lead.notifications?.team?.error ? ` — ${lead.notifications.team.error}` : ""}`}</dd></div>
              <div><dt className="eyebrow">Visitor acknowledgement</dt><dd>{lead.notifications?.visitor?.ok ? "Sent" : `Not sent${lead.notifications?.visitor?.error ? ` — ${lead.notifications.visitor.error}` : ""}`}</dd></div>
            </dl>
          </section>
        </aside>
      </div>
    </div>
  );
}
