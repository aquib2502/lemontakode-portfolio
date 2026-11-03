// Illustrative interface panels. These are CONCEPT ILLUSTRATIONS of the kinds of systems we build —
// deliberately generic (no real client names, no numbers or metrics) and always captioned as illustrations.
// Real delivered work is shown only through the genuine recordings in /our-work.

const Bar = ({ w, className = "" }) => <span className={`block h-2 rounded-[2px] ${className}`} style={{ width: w }} />;

function Chrome({ title, dark }) {
  return (
    <div className={`flex items-center gap-1.5 border-b px-3 py-2.5 ${dark ? "border-white/10" : "border-navy/10"}`}>
      <span className="h-2 w-2 rounded-full bg-[#ff6b5e]" />
      <span className="h-2 w-2 rounded-full bg-lemon" />
      <span className="h-2 w-2 rounded-full bg-leaf" />
      <span className={`ml-3 font-mono text-[0.62rem] ${dark ? "text-white/50" : "text-navy/50"}`}>{title}</span>
    </div>
  );
}

const STATUS = {
  done: "bg-leaf/20 text-leaf-deep",
  doing: "bg-lemon/40 text-navy",
  wait: "bg-navy/10 text-navy/60",
};
const STATUS_DARK = { done: "bg-leaf/25 text-[#9fd47a]", doing: "bg-lemon/25 text-lemon", wait: "bg-white/10 text-white/60" };

export function DashboardPanel({ dark = false, className = "" }) {
  const rows = [
    ["Order received", "done", "w-[44%]"],
    ["Stock checked", "done", "w-[58%]"],
    ["Invoice prepared", "doing", "w-[36%]"],
    ["Customer notified", "wait", "w-[50%]"],
  ];
  const st = dark ? STATUS_DARK : STATUS;
  return (
    <div
      className={`overflow-hidden rounded-[8px] border shadow-[0_30px_60px_-30px_rgb(8_29_58/0.45)] ${
        dark ? "border-white/10 bg-[#0d2a50] text-white" : "border-navy/10 bg-white text-navy"
      } ${className}`}
    >
      <Chrome title="operations / overview" dark={dark} />
      <div className="grid grid-cols-[3.2rem_1fr]">
        <div className={`space-y-3 border-r p-3 ${dark ? "border-white/10" : "border-navy/10"}`}>
          <span className="block h-5 w-5 rounded-[4px] bg-lemon" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`block h-1.5 w-5 rounded-full ${dark ? "bg-white/20" : "bg-navy/15"}`} />
          ))}
        </div>
        <div className="p-4">
          <div className="grid grid-cols-3 gap-2.5">
            {["Orders", "Customers", "Tasks"].map((l, i) => (
              <div key={l} className={`rounded-[4px] border p-2.5 ${dark ? "border-white/10" : "border-navy/10"}`}>
                <p className={`text-[0.6rem] ${dark ? "text-white/60" : "text-navy/60"}`}>{l}</p>
                <div className="mt-3 flex h-6 items-end gap-[3px]">
                  {[40, 70, 55, 90, 65, 100].map((h, k) => (
                    <span key={k} className={`w-full rounded-[1px] ${k === 4 + (i % 2) ? "bg-lemon" : dark ? "bg-white/25" : "bg-navy/20"}`} style={{ height: `${h * (0.5 + i * 0.2)}%` }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-3.5 space-y-2">
            {rows.map(([label, s, w]) => (
              <li key={label} className="flex items-center gap-3">
                <span className={`text-[0.66rem] ${dark ? "text-white/85" : "text-navy/85"} w-28 shrink-0`}>{label}</span>
                <Bar w="100%" className={`${w} ${dark ? "bg-white/10" : "bg-navy/10"}`} />
                <span className={`ml-auto whitespace-nowrap rounded-full px-2 py-0.5 text-[0.58rem] font-medium ${st[s]}`}>{s === "done" ? "Done" : s === "doing" ? "In progress" : "Waiting"}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function WorkflowPanel({ dark = false, className = "" }) {
  const nodes = ["Order in", "Check stock", "Invoice", "Notify"];
  return (
    <div
      className={`rounded-[8px] border p-4 shadow-[0_24px_50px_-28px_rgb(8_29_58/0.5)] ${
        dark ? "border-white/10 bg-[#0d2a50] text-white" : "border-navy/10 bg-white text-navy"
      } ${className}`}
    >
      <p className={`font-mono text-[0.58rem] uppercase tracking-wider ${dark ? "text-white/50" : "text-navy/50"}`}>Workflow · runs on its own</p>
      <ol className="mt-3 flex items-center">
        {nodes.map((n, i) => (
          <li key={n} className="flex items-center">
            <span className={`rounded-[4px] border px-2 py-1.5 text-[0.62rem] font-medium ${i === 2 ? "border-lemon bg-lemon text-navy" : dark ? "border-white/20" : "border-navy/20"}`}>{n}</span>
            {i < nodes.length - 1 && <span aria-hidden className={`mx-1 h-px w-3 sm:w-5 ${dark ? "bg-white/30" : "bg-navy/30"}`} />}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function PhonePanel({ title = "Today", items = ["Pay electricity bill", "Reorder supplies", "Call back Sam", "Plan the week"], checked = 1, dark = false, className = "" }) {
  return (
    <div className={`w-[13rem] rounded-[1.6rem] border-[5px] p-3 shadow-[0_30px_60px_-26px_rgb(8_29_58/0.55)] ${dark ? "border-white/20 bg-[#0d2a50] text-white" : "border-navy bg-white text-navy"} ${className}`}>
      <span aria-hidden className={`mx-auto mb-3 block h-1 w-10 rounded-full ${dark ? "bg-white/25" : "bg-navy/20"}`} />
      <p className="text-[0.95rem] font-semibold tracking-tight">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((it, i) => (
          <li key={it} className={`flex items-center gap-2 rounded-[4px] border px-2 py-2 text-[0.64rem] ${dark ? "border-white/10" : "border-navy/10"}`}>
            <span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] border ${i < checked ? "border-lemon bg-lemon" : dark ? "border-white/30" : "border-navy/30"}`}>
              {i < checked && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4.2l1.8 1.8L6.5 2" stroke="#081d3a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </span>
            <span className={i < checked ? "line-through opacity-50" : ""}>{it}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-end">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-lemon text-navy text-base leading-none">+</span>
      </div>
    </div>
  );
}

export function IllustrationCaption({ children = "Illustration — a concept, not a client screenshot", className = "" }) {
  return <p className={`font-mono text-[0.66rem] uppercase tracking-[0.08em] ${className}`}>{children}</p>;
}
