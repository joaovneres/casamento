// Divisória floral em SVG usada nos títulos de seção.

export function Ornamento({ className = "" }: { className?: string }) {
  // divisória delicada: ramo horizontal com losango central
  return (
    <svg viewBox="0 0 220 24" className={className} aria-hidden="true">
      <g stroke="#a8b99f" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <path d="M10 12 H92" />
        <path d="M210 12 H128" />
      </g>
      {[30, 50, 70].map((x, i) => (
        <ellipse key={i} cx={x} cy="12" rx="6" ry="2.4" fill="#c8a2c8" transform={`rotate(20 ${x} 12)`} />
      ))}
      {[150, 170, 190].map((x, i) => (
        <ellipse key={i} cx={x} cy="12" rx="6" ry="2.4" fill="#c8a2c8" transform={`rotate(-20 ${x} 12)`} />
      ))}
      <path d="M110 4 L116 12 L110 20 L104 12 Z" fill="#6b3f6e" />
    </svg>
  );
}
