"use client";
import { useState } from "react";
import { evidenceClasses } from "@/lib/content";

export default function EvidenceScale() {
  const [active, setActive] = useState(0);
  const current = evidenceClasses[active];
  return (
    <>
      <div className="scale" role="group" aria-label="Evidence classes">
        {evidenceClasses.map((c, i) => (
          <button key={c.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {c.name}
          </button>
        ))}
      </div>
      <div className="sdef" aria-live="polite">
        <h3>{current.title}</h3>
        <p>{current.text}</p>
      </div>
    </>
  );
}
