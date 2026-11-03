// One concrete scene per service: a small, labelled picture of what the service actually does.
// Pure SVG, themed through `fg` (lines/text) and `hl` (highlight fill). Illustrative, not real client data.
const S = { fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const MONO = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" };
const NAVY = "#081d3a";
// Text colour that stays readable on the highlight fill.
const onHl = (hl) => (hl === "#087bcb" ? "#ffffff" : NAVY);

function Wrap({ children, fg }) {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" fill="none" stroke={fg} {...S} role="presentation" aria-hidden>
      {children}
    </svg>
  );
}

function T({ x, y, children, size = 10, fill, anchor = "start", opacity = 1, weight = 500 }) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fillOpacity={opacity} stroke="none" textAnchor={anchor} fontWeight={weight} style={MONO}>
      {children}
    </text>
  );
}

const Check = ({ cx, cy, stroke }) => <path d={`M${cx - 4} ${cy}l3 3 5-6`} stroke={stroke} strokeWidth="2" />;

export const DIAGRAMS = {
  // Four steps that trigger each other with nobody pressing anything.
  automation: ({ fg, hl }) => {
    const steps = ["Order confirmed", "Invoice created", "Customer notified", "Stock updated"];
    return (
      <Wrap fg={fg}>
        {steps.map((label, i) => {
          const y = 20 + i * 54;
          return (
            <g key={label}>
              {i > 0 && <path d={`M60 ${y - 18}V${y}`} strokeDasharray="3 4" strokeOpacity=".6" />}
              <rect x="34" y={y} width="252" height="36" rx="4" fill={i === 0 ? hl : "none"} strokeOpacity={i === 0 ? 1 : 0.7} />
              <circle cx="60" cy={y + 18} r="9" fill={i === 0 ? NAVY : "none"} stroke={i === 0 ? "none" : fg} />
              <Check cx={60} cy={y + 18} stroke={i === 0 ? hl : fg} />
              <T x={80} y={y + 22} size={11} fill={i === 0 ? NAVY : fg}>{label}</T>
              <T x={272} y={y + 22} size={9} anchor="end" fill={i === 0 ? NAVY : fg} opacity={0.6}>{i === 0 ? "start" : "auto"}</T>
            </g>
          );
        })}
      </Wrap>
    );
  },

  // The same system, showing two different people only what they need.
  custom: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <rect x="22" y="30" width="132" height="162" rx="5" fill={hl} fillOpacity=".2" />
      <T x={34} y={52} size={10} fill={fg}>OWNER VIEW</T>
      {[28, 52, 38, 70].map((h, i) => (
        <rect key={i} x={36 + i * 26} y={150 - h} width="16" height={h} rx="2" fill={i === 3 ? hl : "none"} stroke={i === 3 ? "none" : fg} />
      ))}
      <path d="M34 156h108" strokeOpacity=".5" />
      <T x={34} y={176} size={9} fill={fg} opacity={0.7}>Sales this month</T>

      <rect x="166" y="30" width="132" height="162" rx="5" />
      <T x={178} y={52} size={10} fill={fg}>STAFF VIEW</T>
      {["Pack order", "Call customer", "Update stock"].map((t, i) => (
        <g key={t}>
          <rect x="178" y={70 + i * 34} width="14" height="14" rx="2" fill={i === 0 ? hl : "none"} stroke={i === 0 ? "none" : fg} />
          {i === 0 && <Check cx={185} cy={77} stroke={onHl(hl)} />}
          <T x={200} y={81 + i * 34} size={9.5} fill={fg}>{t}</T>
        </g>
      ))}
      <T x={160} y={220} size={9.5} anchor="middle" fill={fg} opacity={0.75}>One system. Each person sees what they need.</T>
    </Wrap>
  ),

  // A management system: modules on the left, records on the right.
  erp: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <rect x="20" y="26" width="82" height="188" rx="5" strokeOpacity=".6" />
      {["Customers", "Orders", "Stock", "Staff"].map((m, i) => (
        <g key={m}>
          {i === 0 && <rect x="26" y="38" width="70" height="26" rx="3" fill={hl} stroke="none" />}
          <T x={34} y={55 + i * 34} size={9.5} fill={i === 0 ? NAVY : fg}>{m}</T>
        </g>
      ))}
      <T x={118} y={46} size={11} fill={fg}>Customers</T>
      <path d="M118 56h182" strokeOpacity=".5" />
      {[["Follow up", true], ["Paid", false], ["New", false], ["Paid", false]].map(([status, on], i) => (
        <g key={i}>
          <rect x="118" y={68 + i * 36} width="182" height="30" rx="3" fill={on ? hl : "none"} fillOpacity={on ? 0.9 : 0} strokeOpacity={on ? 0 : 0.5} />
          <circle cx="134" cy={83 + i * 36} r="6" stroke={on ? NAVY : fg} strokeOpacity={on ? 1 : 0.7} />
          <path d={`M148 ${83 + i * 36}h52`} stroke={on ? NAVY : fg} strokeOpacity={on ? 1 : 0.5} />
          <T x={290} y={87 + i * 36} size={9} anchor="end" fill={on ? NAVY : fg} opacity={on ? 1 : 0.75}>{status}</T>
        </g>
      ))}
    </Wrap>
  ),

  // A document goes in; the useful details come out.
  ai: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <rect x="24" y="34" width="104" height="170" rx="4" />
      <T x={36} y={56} size={10} fill={fg}>INVOICE</T>
      <path d="M36 72h80M36 88h60M36 104h80M36 120h48M36 150h80M36 166h40" strokeOpacity=".55" />
      <path d="M134 120h26" strokeDasharray="3 5" />
      <path d="M156 114l8 6-8 6" />
      {[["Invoice no.", "1042"], ["Amount", "12,400"], ["Due date", "30 Nov"]].map(([k, v], i) => (
        <g key={k}>
          <T x={176} y={50 + i * 56} size={9} fill={fg} opacity={0.75}>{k}</T>
          <rect x="176" y={56 + i * 56} width="122" height="30" rx="3" fill={hl} stroke="none" />
          <T x={188} y={76 + i * 56} size={12} fill={NAVY} weight={700}>{v}</T>
        </g>
      ))}
    </Wrap>
  ),

  // A website and a phone app working from the same place.
  webmobile: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <rect x="20" y="42" width="204" height="150" rx="5" />
      <path d="M20 64h204" strokeOpacity=".6" />
      <circle cx="34" cy="53" r="3" fill={fg} stroke="none" />
      <circle cx="46" cy="53" r="3" fill={fg} stroke="none" opacity=".6" />
      <circle cx="58" cy="53" r="3" fill={fg} stroke="none" opacity=".35" />
      <T x={36} y={92} size={12} fill={fg} weight={700}>Book a service</T>
      <path d="M36 106h110M36 120h86" strokeOpacity=".5" />
      <rect x="36" y="140" width="86" height="28" rx="14" fill={hl} stroke="none" />
      <T x={79} y={158} size={10} anchor="middle" fill={onHl(hl)} weight={700}>Book now</T>
      <rect x="150" y="84" width="58" height="84" rx="3" strokeOpacity=".5" />

      <rect x="236" y="62" width="64" height="130" rx="10" />
      <path d="M258 70h20" strokeOpacity=".6" />
      <path d="M248 96h40M248 112h30M248 128h38" strokeOpacity=".5" />
      <rect x="246" y="152" width="44" height="22" rx="11" fill={hl} stroke="none" />
      <T x={268} y={167} size={8.5} anchor="middle" fill={onHl(hl)} weight={700}>Book</T>
      <T x={160} y={218} size={9.5} anchor="middle" fill={fg} opacity={0.75}>Same service, on any screen</T>
    </Wrap>
  ),

  // Separate tools connected through shared data.
  integration: ({ fg, hl }) => (
    <Wrap fg={fg}>
      {[[24, 30, "Website"], [216, 30, "Accounts"], [120, 170, "Stock"]].map(([x, y, label]) => (
        <g key={label}>
          <rect x={x} y={y} width="80" height="32" rx="4" />
          <T x={x + 40} y={y + 20} size={10.5} anchor="middle" fill={fg}>{label}</T>
        </g>
      ))}
      <path d="M72 62L138 100M248 62L182 100M160 170V150" strokeDasharray="4 5" strokeOpacity=".8" />
      <circle cx="160" cy="120" r="32" fill={hl} stroke="none" />
      <T x={160} y={118} size={10} anchor="middle" fill={onHl(hl)} weight={700}>Shared</T>
      <T x={160} y={131} size={10} anchor="middle" fill={onHl(hl)} weight={700}>data</T>
      <T x={160} y={226} size={9.5} anchor="middle" fill={fg} opacity={0.75}>Enter it once. It appears everywhere.</T>
    </Wrap>
  ),

  // A product with plans that people sign up for.
  saas: ({ fg, hl }) => (
    <Wrap fg={fg}>
      {[["Free", 26, false], ["Pro", 116, true], ["Team", 206, false]].map(([name, x, hot]) => (
        <g key={name}>
          <rect x={x} y={hot ? 36 : 50} width="88" height={hot ? 156 : 142} rx="5" fill={hot ? hl : "none"} stroke={hot ? "none" : fg} strokeOpacity={hot ? 1 : 0.7} />
          <T x={x + 12} y={hot ? 62 : 76} size={11} fill={hot ? onHl(hl) : fg} weight={700}>{name}</T>
          <path d={`M${x + 12} ${hot ? 82 : 96}h58M${x + 12} ${hot ? 98 : 112}h48M${x + 12} ${hot ? 114 : 128}h54`} stroke={hot ? onHl(hl) : fg} strokeOpacity=".55" />
          <rect x={x + 12} y={hot ? 150 : 152} width="64" height="24" rx="12" fill={hot ? NAVY : "none"} stroke={hot ? "none" : fg} />
          <T x={x + 44} y={hot ? 166 : 168} size={9} anchor="middle" fill={hot ? "#ffffff" : fg} weight={700}>Sign up</T>
        </g>
      ))}
      <T x={160} y={226} size={9.5} anchor="middle" fill={fg} opacity={0.75}>Accounts, plans and billing built in</T>
    </Wrap>
  ),

  // A phone holding one person's routine.
  personal: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <rect x="88" y="14" width="144" height="212" rx="14" />
      <path d="M144 24h32" strokeOpacity=".6" />
      <T x={104} y={56} size={12} fill={fg} weight={700}>This week</T>
      {["Renew insurance", "Book a service", "Send invoice", "Plan trip"].map((t, i) => (
        <g key={t}>
          <rect x="104" y={76 + i * 34} width="16" height="16" rx="3" fill={i < 2 ? hl : "none"} stroke={i < 2 ? "none" : fg} />
          {i < 2 && <Check cx={112} cy={84 + i * 34} stroke={onHl(hl)} />}
          <T x={128} y={88 + i * 34} size={9} fill={fg} opacity={i < 2 ? 0.6 : 1}>{t}</T>
        </g>
      ))}
      {[["Receipts", 6, 96], ["Warranties", 240, 148], ["Notes", 252, 200]].map(([t, x, y]) => (
        <g key={t}>
          <rect x={x} y={y - 14} width={t === "Warranties" ? 70 : 56} height="24" rx="12" strokeOpacity=".8" />
          <T x={x + (t === "Warranties" ? 35 : 28)} y={y + 2} size={8.5} anchor="middle" fill={fg}>{t}</T>
        </g>
      ))}
    </Wrap>
  ),
};
