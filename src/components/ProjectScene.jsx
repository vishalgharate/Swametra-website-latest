// Background drawing: windmills ya construction crane (poora SVG code se bana hai)
function Turbine({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0 L-10 230 H10 L4 0 Z" fill="#cfe0ff" />
      {[0, 120, 240].map((angle) => (
        <path key={angle} d="M0 0 C -9 -30 -7 -80 0 -115 C 4 -80 7 -30 0 0 Z" fill="#eaf2ff" transform={`rotate(${angle + 12})`} />
      ))}
      <circle r="7" fill="#ffffff" />
    </g>
  );
}

function Construction() {
  return (
    <g>
      <g stroke="#9fb6e8" strokeWidth="5" fill="none">
        {[90, 130, 170, 210, 250].map((y) => <path key={y} d={`M90 ${y}H300`} />)}
        {[95, 145, 195, 245, 295].map((x) => <path key={x} d={`M${x} 80V300`} />)}
      </g>
      <g stroke="#ff9d0a" strokeWidth="5" fill="none">
        <path d="M360 300V40M385 300V40M360 40L385 70L360 100L385 130L360 160L385 190L360 220L385 250L360 280" />
        <path d="M180 40H470M180 58H470M180 40L200 58L220 40L240 58L260 40L280 58L300 40L320 58L340 40L360 58" />
        <path d="M372 8L220 40M372 8L450 40M372 8V40" strokeWidth="2.5" />
        <path d="M220 58V112" strokeWidth="2" />
      </g>
      <rect x="203" y="112" width="34" height="14" fill="#ff8a00" />
    </g>
  );
}

export default function ProjectScene({ type, image, className = "" }) {
  const fade = "[mask-image:linear-gradient(to_right,transparent,black_45%)]";

  if (image) {
    return <img src={image} alt="" className={`pointer-events-none absolute object-cover ${fade} ${className}`} />;
  }

  return (
    <svg viewBox="0 0 480 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" className={`pointer-events-none absolute opacity-25 lg:opacity-60 ${fade} ${className}`}>
      {type === "wind" ? (
        <>
          <Turbine x={150} y={135} s={0.7} />
          <Turbine x={285} y={90} s={1} />
          <Turbine x={430} y={125} s={0.85} />
          <path d="M0 300 C120 250 220 285 320 262 S440 255 480 270 V300 Z" fill="#0b5cff" opacity="0.5" />
        </>
      ) : (
        <Construction />
      )}
    </svg>
  );
}
