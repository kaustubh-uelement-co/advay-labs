"use client";
import { useState } from "react";
import { layers } from "@/lib/content";

const C = 205;
const plates: [number, number][] = [
  [70, 150],
  [165, 128],
  [260, 108],
  [345, 88],
  [420, 70],
];

const rods = plates.slice(0, -1).flatMap(([y], i) => {
  const [nextY, r] = plates[i + 1];
  return [-0.82, -0.3, 0.3, 0.82].map((k) => `M${C + k * r} ${y + 8}V${nextY}`);
});
const cables = Array.from({ length: 6 }, (_, k) => {
  const bend = k % 2 ? 11 : -11;
  const loops = plates.slice(0, -1).map(([y], i) => `V${(y + plates[i + 1][0]) / 2 - 10}q${bend} 16 0 32`);
  return `M${C - 40 + k * 16} 28${loops.join("")}V456`;
});
const qubits = Array.from(
  { length: 16 },
  (_, k) => `M${C - 28 + (k % 4) * 16} ${498 + Math.floor(k / 4) * 14}h8m-4 -4v8`,
);
const dies = [-3, -2, -1, 0, 1, 2, 3].map((i) => {
  const h = Math.round(Math.sqrt(52 ** 2 - (i * 14) ** 2) * 100) / 100;
  return `M${456 + i * 14} ${520 - h}V${520 + h}M${456 - h} ${520 + i * 14}H${456 + h}`;
});

export default function SystemLayers() {
  const [active, setActive] = useState(0);
  const layer = (i: number) => ({ className: i === active ? "layer on" : "layer" });
  return (
    <div className="sys">
      <svg
        viewBox="0 0 560 620"
        role="img"
        aria-label="Diagram of a cryostat with a processor at its base, next to a wafer and a control rack"
      >
        <g {...layer(2)}>
          <path className="nf" d={rods.join("")} />
          {plates.map(([y, r]) => (
            <g key={y}>
              <path d={`M${C - r} ${y}v10a${r} ${r * 0.16} 0 0 0 ${2 * r} 0v-10`} />
              <ellipse cx={C} cy={y} rx={r} ry={r * 0.16} />
            </g>
          ))}
          <path d={`M${C - 52} 456h104v112h-104z`} />
          <path className="nf" d={`M${C - 52} 474h104`} />
        </g>
        <g {...layer(3)}>
          <path className="nf" d={cables.join("")} />
          <path className="nf" d={`M${C - 40} 28C${C - 40} 8 330 8 330 30V322H390`} />
          <path d="M390 296h132v66H390z" />
          <path className="nf" d="M402 329q9-26 18 0t18 0 18 0 18 0" />
          <circle cx="500" cy="329" r="8" />
        </g>
        <g {...layer(0)}>
          <path d={`M${C - 36} 486h72v66h-72z`} />
          <path className="nf" d={qubits.join("")} />
        </g>
        <g {...layer(1)}>
          <circle cx="456" cy="520" r="55" />
          <path className="nf" d={dies.join("")} />
        </g>
        <g {...layer(4)}>
          <path d="M390 196h132v88H390z" />
          <path className="nf" d="M404 268h104M404 262c30 0 38-4 44-34s12-30 16 0 14 34 44 34" />
        </g>
        <g {...layer(5)}>
          <path d="M390 96h132v88H390z" />
          <path className="nf" d="M406 122h44M406 138h72M418 154h50M406 168h26" />
        </g>
      </svg>
      <ul className="layers">
        {layers.map((l, i) => (
          <li key={l.name}>
            <button
              type="button"
              aria-expanded={i === active}
              aria-controls={`layer-${i}`}
              onClick={() => setActive(i)}
            >
              {l.name}
            </button>
            <div id={`layer-${i}`} className={i === active ? "fr open" : "fr"}>
              <p>{l.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
