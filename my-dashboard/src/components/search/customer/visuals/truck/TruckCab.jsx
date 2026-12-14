// Front of the truck cab. Stretches to the full height of the trailer (see .cv-cab in customer-visuals.css).
export default function TruckCab() {
  return (
    <svg className="cv-cab" viewBox="0 0 260 560" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M250 540 V40 Q250 22 232 22 L118 22 Q102 22 94 36 L30 280 Q24 300 24 320 L24 520 Q24 540 44 540 Z"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2.5"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M96 62 L228 62 L228 176 L60 176 Z"
        fill="#dbeafe"
        stroke="#60a5fa"
        strokeWidth="2"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path d="M150 220 V500" stroke="#cbd5e1" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <rect x="30" y="300" width="22" height="40" rx="6" fill="#fde68a" stroke="#f59e0b" vectorEffect="non-scaling-stroke" />
      <rect x="30" y="370" width="10" height="110" rx="4" fill="#cbd5e1" />
      <rect x="20" y="518" width="236" height="14" rx="7" fill="#cbd5e1" />
    </svg>
  );
}
