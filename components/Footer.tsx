import Link from "next/link";
import { LIVE_SITE } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="ft">
        <div>
          <Logo />
          <p>Superconducting quantum hardware from India.</p>
        </div>
        <div>
          <h2>Programme</h2>
          <Link href="/sqpu256">SQPU256</Link>
          <Link href="/research">Research</Link>
          <Link href="/evidence">Evidence</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/team">Team</Link>
          <Link href="/tvarit">Tvarit</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h2>Legal, on the live site</h2>
          <a href={`${LIVE_SITE}/privacy`}>Privacy</a>
          <a href={`${LIVE_SITE}/terms`}>Terms</a>
          <a href={`${LIVE_SITE}/acceptable-use`}>Acceptable use</a>
          <a href={`${LIVE_SITE}/refund-policy`}>Refunds</a>
        </div>
      </div>
      <div className="end small">
        <p>© 2026 Advay Labs. Superconducting quantum hardware from India.</p>
        <a className="nexus" href="https://uelement.co/nexus/" target="_blank" rel="noopener noreferrer">
          Built on UElement Nexus
        </a>
      </div>
    </footer>
  );
}
