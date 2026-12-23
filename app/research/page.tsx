import type { Metadata } from "next";
import Link from "next/link";
import ResearchThemes from "@/components/ResearchThemes";

export const metadata: Metadata = {
  title: "Research",
  description: "Six research themes, from superconducting devices to workload mapping.",
};

export default function ResearchPage() {
  return (
    <>
      <section className="top">
        <h1>Six questions, from device to workload</h1>
        <p className="lead">
          Our research covers the engineering needed to scale superconducting quantum systems. Specific
          designs, datasets and partner work remain confidential.
        </p>
        <div className="row">
          <Link className="btn main" href="/contact">
            Propose research
          </Link>
        </div>
      </section>
      <section className="band tight">
        <h2>Research themes</h2>
        <ResearchThemes />
      </section>
      <section className="band ch">
        <div className="two">
          <h2>What every result will state</h2>
          <div>
            <p>
              Each published result gives its system configuration, method, assumptions, uncertainty,
              limitations and evidence class.
            </p>
            <div className="row">
              <Link className="btn" href="/evidence">
                Read the evidence standard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
