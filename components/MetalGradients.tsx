const stops: [number, string][] = [
  [0, "#9a7120"],
  [0.2, "#e0b843"],
  [0.4, "#fff3b8"],
  [0.55, "#d4a937"],
  [0.75, "#a87a1e"],
  [1, "#f7e08c"],
];
const gradients = [
  { id: "metal-ring", x1: 110, y1: 112, x2: 154, y2: 152 },
  { id: "metal-diagram", x1: 0, y1: 0, x2: 130, y2: 90 },
  { id: "metal-icon", x1: 0, y1: 0, x2: 70, y2: 40 },
  { id: "metal-gate", x1: 0, y1: 0, x2: 45, y2: 45 },
];

/** Shared SVG gradients, rendered once in the layout and referenced by url(#id). */
export default function MetalGradients() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none", overflow: "hidden" }}
      aria-hidden="true"
    >
      <defs>
        {gradients.map((g) => (
          <linearGradient key={g.id} {...g} gradientUnits="userSpaceOnUse" spreadMethod="reflect">
            {stops.map(([o, c]) => (
              <stop key={o} offset={o} stopColor={c} />
            ))}
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}
