// One distinct, abstract diagram per service. Pure SVG, themed through `fg` (lines) and `hl` (highlight fill).
const S = { fill: "none", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

function Wrap({ children, fg }) {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" fill="none" stroke={fg} {...S} role="presentation" aria-hidden>
      {children}
    </svg>
  );
}

export const DIAGRAMS = {
  saas: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <rect x="70" y="30" width="180" height="120" rx="4" strokeOpacity=".35" />
      <rect x="55" y="55" width="180" height="120" rx="4" strokeOpacity=".6" />
      <rect x="40" y="80" width="180" height="120" rx="4" fill={hl} fillOpacity=".25" />
      <path d="M58 105h70M58 125h110M58 145h50" />
      <rect x="150" y="150" width="52" height="30" rx="3" fill={hl} stroke="none" />
      <path d="M163 165h26" stroke="#081d3a" />
      <circle cx="270" cy="50" r="5" fill={fg} stroke="none" />
      <circle cx="290" cy="70" r="5" fill={fg} stroke="none" opacity=".6" />
      <circle cx="270" cy="90" r="5" fill={fg} stroke="none" opacity=".35" />
    </Wrap>
  ),
  maas: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <circle cx="160" cy="120" r="30" fill={hl} stroke="none" />
      <path d="M148 120h24M160 108v24" stroke="#081d3a" />
      {[[60, 50], [260, 50], [60, 190], [260, 190], [160, 28], [160, 212]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M160 120L${x} ${y}`} strokeOpacity=".4" strokeDasharray="4 6" />
          <rect x={x - 22} y={y - 14} width="44" height="28" rx="3" fill="none" />
          <path d={`M${x - 10} ${y}h20`} strokeOpacity=".5" />
        </g>
      ))}
    </Wrap>
  ),
  erp: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <path d="M30 120h260" strokeOpacity=".5" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M${70 + i * 90} 120V86M${70 + i * 90} 120v34`} strokeOpacity=".5" />
          <rect x={44 + i * 90} y="46" width="52" height="40" rx="3" fill={i === 1 ? hl : "none"} fillOpacity={i === 1 ? 1 : 0} />
          <rect x={44 + i * 90} y="154" width="52" height="40" rx="3" />
          <path d={`M${54 + i * 90} 66h32M${54 + i * 90} 174h32`} stroke={i === 1 ? "#081d3a" : fg} strokeOpacity=".6" />
        </g>
      ))}
    </Wrap>
  ),
  ai: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <path d="M30 70h60M30 100h80M30 130h50M30 160h70" strokeOpacity=".55" />
      <path d="M120 115h40" strokeDasharray="3 6" />
      <circle cx="190" cy="115" r="34" fill={hl} stroke="none" />
      <path d="M190 95v40M170 115h40M176 101l28 28M204 101l-28 28" stroke="#081d3a" strokeWidth="1.6" />
      <path d="M232 115h20" strokeDasharray="3 6" />
      <rect x="258" y="85" width="36" height="60" rx="3" />
      <path d="M266 104l6 6 12-12M266 128h20" />
    </Wrap>
  ),
  automation: ({ fg, hl }) => (
    <Wrap fg={fg}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={26 + i * 72} y="92" width="52" height="56" rx="3" fill={i === 2 ? hl : "none"} />
          <path d={`M${36 + i * 72} 112h32M${36 + i * 72} 126h20`} stroke={i === 2 ? "#081d3a" : fg} strokeOpacity=".6" />
          {i < 3 && <path d={`M${80 + i * 72} 120h14l-5-5M${94 + i * 72} 120l-5 5`} />}
        </g>
      ))}
      <path d="M52 92V62h216v30" strokeOpacity=".4" strokeDasharray="4 6" />
      <path d="M262 84l6 8 6-8" strokeOpacity=".4" />
    </Wrap>
  ),
  custom: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <path d="M110 90l-40 30 40 30M210 90l40 30-40 30" strokeWidth="3" />
      <path d="M180 78l-40 84" strokeWidth="3" stroke={hl} />
      <rect x="30" y="180" width="40" height="26" rx="2" fill={hl} stroke="none" />
      <rect x="76" y="180" width="64" height="26" rx="2" />
      <rect x="146" y="180" width="30" height="26" rx="2" strokeOpacity=".5" />
      <rect x="182" y="180" width="108" height="26" rx="2" strokeOpacity=".5" />
    </Wrap>
  ),
  webmobile: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <rect x="30" y="40" width="190" height="130" rx="4" />
      <path d="M30 62h190" />
      <circle cx="42" cy="51" r="2" fill={fg} stroke="none" />
      <circle cx="52" cy="51" r="2" fill={fg} stroke="none" />
      <path d="M46 88h80M46 106h110M46 124h60" strokeOpacity=".55" />
      <rect x="150" y="116" width="50" height="34" rx="3" fill={hl} fillOpacity=".35" />
      <rect x="196" y="76" width="82" height="140" rx="12" fill="#081d3a" fillOpacity=".12" />
      <rect x="196" y="76" width="82" height="140" rx="12" />
      <path d="M224 88h26M208 112h58M208 130h58M208 148h38" strokeOpacity=".7" />
      <rect x="208" y="170" width="58" height="22" rx="3" fill={hl} stroke="none" />
    </Wrap>
  ),
  integration: ({ fg, hl }) => (
    <Wrap fg={fg}>
      <circle cx="160" cy="120" r="26" fill={hl} stroke="none" />
      <path d="M152 120h16M160 112v16" stroke="#081d3a" />
      {[[48, 52, "A"], [272, 52, "B"], [48, 188, "C"], [272, 188, "D"]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y}L160 120`} strokeOpacity=".45" />
          <rect x={x - 24} y={y - 18} width="48" height="36" rx="3" fill="#081d3a" fillOpacity=".08" />
          <rect x={x - 24} y={y - 18} width="48" height="36" rx="3" />
          <path d={`M${x - 12} ${y - 4}h24M${x - 12} ${y + 6}h14`} strokeOpacity=".55" />
        </g>
      ))}
    </Wrap>
  ),
};
