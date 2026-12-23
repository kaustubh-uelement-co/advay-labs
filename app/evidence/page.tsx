import type { Metadata } from "next";
import EvidenceScale from "@/components/EvidenceScale";

export const metadata: Metadata = {
  title: "Evidence",
  description: "How Advay Labs labels designed, simulated, fabricated and measured results.",
};

export default function EvidencePage() {
  return (
    <>
      <section className="top">
        <h1>A statement is only as strong as its evidence</h1>
        <p className="lead">
          Quantum hardware is a field where confident language can run ahead of measured reality. We attach an
          evidence class to every technical claim.
        </p>
      </section>
      <section className="band lite">
        <h2>Six evidence classes</h2>
        <EvidenceScale />
      </section>
      <section className="band">
        <h2>How a claim gets published</h2>
        <p className="lead">
          A claim moves up because a new artefact supports it: a simulation record, a cooldown log, a
          measurement report.
        </p>
        <ol className="defs steps">
          <li>
            <h3>Question</h3>
            <p>State the engineering question and the evidence needed to answer it.</p>
          </li>
          <li>
            <h3>Design basis</h3>
            <p>Record assumptions, constraints and acceptance criteria.</p>
          </li>
          <li>
            <h3>Simulation</h3>
            <p>Compute under a declared model with its known limits.</p>
          </li>
          <li>
            <h3>Projection</h3>
            <p>Extrapolate only from stated assumptions, and label it.</p>
          </li>
          <li>
            <h3>Fabrication</h3>
            <p>Record that a physical artefact exists, without implying that it works.</p>
          </li>
          <li>
            <h3>Measurement</h3>
            <p>Collect data on identified hardware, with uncertainty.</p>
          </li>
          <li>
            <h3>Reconciliation</h3>
            <p>Compare the measurement with the prediction and update the model.</p>
          </li>
          <li>
            <h3>Publication</h3>
            <p>Publish with the evidence class attached.</p>
          </li>
        </ol>
      </section>
      <section className="band blk">
        <div className="two">
          <h2>What we won’t say</h2>
          <ul className="defs">
            <li>
              <h3>Performance</h3>
              <p>No coherence, fidelity or error rate until it’s measured on identified hardware.</p>
            </li>
            <li>
              <h3>Working qubits</h3>
              <p>SQPU256 is a 256-qubit target, never 256 working qubits.</p>
            </li>
            <li>
              <h3>Manufacturing</h3>
              <p>No “tape-out ready” or “foundry-approved” without written sign-off.</p>
            </li>
            <li>
              <h3>Partnerships</h3>
              <p>No partner names or logos without written permission.</p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
