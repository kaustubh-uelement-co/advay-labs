import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { FOUNDERS_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Propose a research, foundry, packaging or institutional collaboration.",
};

export default function ContactPage() {
  return (
    <>
      <section className="top">
        <h1>Bring us a defined problem</h1>
        <p className="lead">
          Name the technical area, what you can contribute or need, and the next step you have in mind.
        </p>
      </section>
      <section className="band ch tight">
        <div className="two">
          <div>
            <h2>Write to the founders</h2>
            <p className="lead">
              The form prepares an email for you to review and send. You can also write directly to{" "}
              <a href={`mailto:${FOUNDERS_EMAIL}`}>{FOUNDERS_EMAIL}</a>.
            </p>
            <p className="after">
              Please leave out confidential engineering detail. We’ll agree confidentiality first.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
