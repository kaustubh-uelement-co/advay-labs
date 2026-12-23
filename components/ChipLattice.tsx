"use client";
import { useEffect, useRef, useState } from "react";
import { stages } from "@/lib/content";
import { createLattice, type Lattice } from "@/lib/lattice";

export default function ChipLattice() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const lattice = useRef<Lattice | null>(null);
  const [stage, setStage] = useState(stages[3]);

  useEffect(() => {
    const view = createLattice(canvas.current!);
    lattice.current = view;
    view.pulse();
    return () => view.destroy();
  }, []);

  return (
    <div className="chip">
      <canvas
        ref={canvas}
        role="img"
        aria-label="Illustration of a 16 by 16 lattice of qubit sites joined by couplers, with the selected development stage outlined in gold"
      />
      <div className="stages" role="group" aria-label="Development stage">
        {stages.map((s) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={s === stage}
            onClick={() => {
              setStage(s);
              lattice.current?.setStage(s.size);
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="cap">
        <span aria-live="polite">{stage.note} Illustrative layout.</span>{" "}
        <button type="button" onClick={() => lattice.current?.pulse()}>
          Send a pulse
        </button>
      </p>
    </div>
  );
}
