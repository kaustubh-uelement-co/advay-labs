import type { Metadata } from "next";
import Link from "next/link";
import CircuitDemo from "@/components/CircuitDemo";
import Plans from "@/components/Plans";
import { PLATFORM } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tvarit",
  description: "Digital engineering software for circuit analysis, architecture mapping and simulation.",
};

export default function TvaritPage() {
  return (
    <>
      <section className="top">
        <h1>Test the architecture before the hardware exists</h1>
        <p className="lead">
          Tvarit analyses circuits, maps them to an architecture, projects resources, models noise and labels
          every figure with its evidence class.
        </p>
        <div className="row">
          <a className="btn main" href={`${PLATFORM}/register`}>
            Start a free trial
          </a>
          <a className="btn" href={`${PLATFORM}/login`}>
            Sign in to Tvarit
          </a>
        </div>
      </section>
      <section className="band ch">
        <h2>Run a small circuit</h2>
        <p className="lead">
          This demo computes an ideal result in your browser. It isn’t connected to Tvarit or to a physical
          processor.
        </p>
        <CircuitDemo />
      </section>
      <section className="band">
        <h2>Access plans</h2>
        <p className="lead">Plans cover Tvarit software only. Annual billing includes two months free.</p>
        <Plans />
        <p className="small after">
          Institutional access, custom architecture profiles and API volume are agreed separately.{" "}
          <Link href="/contact">Ask about institutional access</Link>.
        </p>
      </section>
    </>
  );
}
