import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team",
  description: "The founders and scientific advisor behind Advay Labs.",
};

export default function TeamPage() {
  return (
    <>
      <section className="top">
        <h1>The people behind the programme</h1>
      </section>
      <section className="band tight">
        <article className="person">
          <h2>Sachin Kumar</h2>
          <div>
            <h3>Chief Executive Officer and Co-founder</h3>
            <p>
              Sachin leads vision, strategy and ecosystem development. He brings experience in enterprise
              technology and deep-technology ventures, and holds a Global Executive MBA (PGPMAX) from the
              Indian School of Business, Hyderabad.
            </p>
            <a href="https://www.linkedin.com/in/kumarsachin30/">Sachin on LinkedIn</a>
          </div>
        </article>
        <article className="person">
          <h2>Vaibhav Tripathi</h2>
          <div>
            <h3>Chief Technology Officer and Co-founder</h3>
            <p>
              Vaibhav leads engineering, architecture and the technology roadmap. He works on advanced systems
              and quantum engineering, turning research requirements into technical programmes.
            </p>
            <a href="https://www.linkedin.com/in/vaibhavtripathi/">Vaibhav on LinkedIn</a>
          </div>
        </article>
        <article className="person">
          <h2>Prof. Shailendra Kumar Varshney</h2>
          <div>
            <h3>Scientific Advisor and NQM Nodal Officer, IIT Kharagpur</h3>
            <p>
              Prof. Varshney is a professor of Electronics and Electrical Communication Engineering. He leads
              research in fibre optics, nano and quantum photonics, and advises on scientific direction and
              research quality.
            </p>
            <a href="https://www.linkedin.com/in/shailendra-varshney-89592165/">Prof. Varshney on LinkedIn</a>
          </div>
        </article>
      </section>
    </>
  );
}
