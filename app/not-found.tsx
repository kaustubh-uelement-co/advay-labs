import Link from "next/link";

export default function NotFound() {
  return (
    <section className="top">
      <h1>This page doesn’t exist</h1>
      <p className="lead">
        The address may have changed. Start again from the home page, or write to the founders.
      </p>
      <div className="row">
        <Link className="btn main" href="/">
          Go to the home page
        </Link>
        <Link className="btn" href="/contact">
          Contact Advay Labs
        </Link>
      </div>
    </section>
  );
}
