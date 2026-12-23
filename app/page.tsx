import Link from "next/link";
import ChipLattice from "@/components/ChipLattice";
import EvidenceScale from "@/components/EvidenceScale";
import SystemLayers from "@/components/SystemLayers";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="copy">
          <h1>A 256-qubit superconducting processor, and every layer behind it.</h1>
          <p className="lead">
            Advay Labs is developing SQPU256 in India. It is a target architecture in development, and we
            publish device performance only after we measure it.
          </p>
          <div className="row">
            <Link className="btn main" href="/contact">
              Propose a collaboration
            </Link>
            <Link className="btn" href="/sqpu256">
              Explore SQPU256
            </Link>
          </div>
        </div>
        <ChipLattice />
      </section>
      <section className="band ch">
        <p className="say">
          We build indigenous quantum processing capability through disciplined engineering, benchmarked
          research and measured hardware learning.
        </p>
      </section>
      <section className="band">
        <h2>Six engineering layers, one system</h2>
        <p className="lead">
          A processor is only useful with everything that keeps it cold, controlled and calibrated. Choose a
          layer to see where it sits.
        </p>
        <SystemLayers />
      </section>
      <section className="band lite">
        <h2>Every claim carries its evidence</h2>
        <p className="lead">
          A simulation is not a measurement, and a target is not an achieved result. Six labels show how much
          weight a statement can carry.
        </p>
        <EvidenceScale />
        <Link className="btn" href="/evidence">
          Read the evidence standard
        </Link>
      </section>
      <section className="band blk">
        <div className="two">
          <div>
            <h2>Let’s solve the hard parts together</h2>
            <p className="lead">
              We’re looking for partners with a defined technical question and something to contribute.
            </p>
            <div className="row">
              <Link className="btn" href="/contact">
                Start a conversation
              </Link>
            </div>
          </div>
          <ul className="defs">
            <li>
              <h3>Foundries</h3>
              <p>Process review, test structures and design for manufacture</p>
            </li>
            <li>
              <h3>Packaging</h3>
              <p>Package integration, shielding and thermalisation</p>
            </li>
            <li>
              <h3>Microwave</h3>
              <p>Control, readout and instrumentation</p>
            </li>
            <li>
              <h3>Measurement</h3>
              <p>Cooldown access, calibration and measurement campaigns</p>
            </li>
            <li>
              <h3>Universities</h3>
              <p>Joint research, doctoral projects and co-authored papers</p>
            </li>
            <li>
              <h3>Institutions</h3>
              <p>Multi-year programmes with shared facilities and milestones</p>
            </li>
          </ul>
        </div>
      </section>
      <section className="band">
        <div className="two">
          <h2>Questions we’re asked most</h2>
          <div>
            <details>
              <summary>Is SQPU256 available today?</summary>
              <p>
                No. SQPU256 is a target architecture in development. No 256-qubit processor has been announced
                as fabricated, measured or commercially available.
              </p>
            </details>
            <details>
              <summary>What are Tile-1, SQPU16 and SQPU64?</summary>
              <p>
                They are hardware-learning milestones on the way to SQPU256. Each one resolves specific risks
                in device behaviour, packaging, control, readout, calibration and manufacturing before the
                system scales.
              </p>
            </details>
            <details>
              <summary>What is Tvarit?</summary>
              <p>
                Tvarit is our digital engineering platform for circuit analysis, architecture mapping,
                simulation, resource estimation and noise modelling.
              </p>
            </details>
            <details>
              <summary>Do you publish processor details?</summary>
              <p>
                We publish architecture, research areas and collaboration interfaces. Dimensions, process
                parameters, layouts and partner information stay confidential.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
