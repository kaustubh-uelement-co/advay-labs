import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SQPU256",
  description: "A 256-qubit superconducting processor target, engineered as one integrated system.",
};

export default function Sqpu256Page() {
  return (
    <>
      <section className="top">
        <h1>SQPU256</h1>
        <p className="lead">
          A 256-qubit superconducting processor, engineered together with its package, cryogenics, microwave
          control, readout, calibration and software.
        </p>
        <div className="row">
          <Link className="btn main" href="/contact">
            Discuss a technical workstream
          </Link>
          <Link className="btn" href="/evidence">
            See how we label evidence
          </Link>
        </div>
      </section>
      <section className="band ch">
        <div className="two">
          <div>
            <h2>Where the programme stands</h2>
          </div>
          <ul className="defs">
            <li>
              <h3>Status</h3>
              <p>Target architecture in development</p>
            </li>
            <li>
              <h3>Target scale</h3>
              <p>256 superconducting qubits</p>
            </li>
            <li>
              <h3>Performance figures</h3>
              <p>None published. They follow fabrication, testing and measurement.</p>
            </li>
            <li>
              <h3>Development method</h3>
              <p>
                Design and simulation first, then fabrication and measurement, with a review before each step
                up.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="band">
        <h2>Four stages to 256</h2>
        <p className="lead">
          Scale increases only when the evidence and the remaining risks have been reviewed.
        </p>
        <ol className="defs steps">
          <li>
            <h3>SQPU Tile-1</h3>
            <p>The first physical milestone, where models meet measured hardware.</p>
          </li>
          <li>
            <h3>SQPU16</h3>
            <p>Carries the lessons from Tile-1 into a larger device.</p>
          </li>
          <li>
            <h3>SQPU64</h3>
            <p>Continues to retire integration, control, calibration and manufacturing risk.</p>
          </li>
          <li>
            <h3>SQPU256</h3>
            <p>
              The flagship target: the processor and the layers that operate it, as one integrated system.
            </p>
          </li>
        </ol>
      </section>
      <section className="band blk">
        <div className="two">
          <h2>What the engineering has to get right</h2>
          <ul className="defs">
            <li>
              <h3>Frequency planning</h3>
              <p>Fabrication variation and frequency allocation are first-order design inputs.</p>
            </li>
            <li>
              <h3>Couplers and crosstalk</h3>
              <p>Coupler behaviour and unwanted interaction are studied together.</p>
            </li>
            <li>
              <h3>Readout</h3>
              <p>Readout organisation is designed alongside the lattice.</p>
            </li>
            <li>
              <h3>Package parasitics</h3>
              <p>Package interactions shape decisions about the chip.</p>
            </li>
            <li>
              <h3>Yield</h3>
              <p>Architecture choices account for what can be manufactured.</p>
            </li>
            <li>
              <h3>Repeatable calibration</h3>
              <p>Models are reconciled against physical measurements.</p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
