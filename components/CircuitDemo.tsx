"use client";
import { useState } from "react";
import { runCircuit } from "@/lib/circuit";

const SHOTS = 1024;
const circuits = [
  { name: "Bell pair", qubits: 2 },
  { name: "GHZ-4", qubits: 4 },
];

function Diagram({ qubits }: { qubits: number }) {
  const y = (q: number) => 30 + q * 44;
  return (
    <svg
      viewBox={`0 0 400 ${qubits * 44 + 20}`}
      role="img"
      aria-label={`Circuit: a Hadamard gate on q0, then ${qubits - 1} CNOT, then measurement of every qubit`}
    >
      {Array.from({ length: qubits }, (_, q) => (
        <g key={q}>
          <path d={`M34 ${y(q)}H392`} stroke="#74767c" />
          <text x="0" y={y(q) + 5} fill="#d3d4d7" fontSize="15">{`q${q}`}</text>
          <path d={`M352 ${y(q) - 14}h32v28h-32z`} fill="#222326" stroke="#a3a5aa" />
          <path d={`M358 ${y(q) + 6}a10 10 0 0 1 20 0M368 ${y(q) + 6}l7-11`} fill="none" stroke="#d3d4d7" />
        </g>
      ))}
      <path d="M58 14h32v32H58z" fill="#222326" stroke="url(#metal-gate)" strokeWidth="2" />
      <text x="74" y="35" textAnchor="middle" fill="#f3f3f4" fontSize="16">
        H
      </text>
      {Array.from({ length: qubits - 1 }, (_, q) => {
        const x = 136 + q * 62;
        return (
          <g key={q} stroke="#d3d4d7">
            <path d={`M${x} ${y(q)}V${y(q) + 55}M${x - 11} ${y(q) + 44}h22`} />
            <circle cx={x} cy={y(q)} r="5" fill="#d3d4d7" />
            <circle cx={x} cy={y(q) + 44} r="11" fill="none" />
          </g>
        );
      })}
    </svg>
  );
}

export default function CircuitDemo() {
  const [circuit, setCircuit] = useState(circuits[0]);
  const [counts, setCounts] = useState<number[] | null>(null);
  const rows = counts
    ?.map((count, i) => ({ count, state: i.toString(2).padStart(circuit.qubits, "0") }))
    .filter((r) => circuit.qubits === 2 || r.count > 0);
  return (
    <div className="bench">
      <div>
        <div className="stages" role="group" aria-label="Circuit">
          {circuits.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-pressed={c === circuit}
              onClick={() => {
                setCircuit(c);
                setCounts(null);
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
        <Diagram qubits={circuit.qubits} />
        <button
          type="button"
          className="btn run"
          onClick={() => setCounts(runCircuit(circuit.qubits, SHOTS))}
        >
          Run 1,024 shots
        </button>
      </div>
      <div aria-live="polite">
        <h3>Simulated, ideal</h3>
        {rows ? (
          <>
            {rows.map((r) => (
              <div className="bar" key={r.state}>
                <span>{r.state}</span>
                <i>
                  <b style={{ width: `${(r.count / SHOTS) * 100}%` }} />
                </i>
                <span>{r.count}</span>
              </div>
            ))}
            <p className="small">
              {circuit.qubits === 2 ? "The two qubits always agree" : "All four qubits always agree"}: every
              shot reads all zeros or all ones.
            </p>
          </>
        ) : (
          <p className="small">Run the circuit to see how often each result appears.</p>
        )}
      </div>
    </div>
  );
}
