import Link from "next/link";
import { drJoy } from "./content";

/** Instrumental's own footer: wordmark, tagline and five links on black. */
export function InstrumentalFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <div>
          <a className="wordmark" href="#home">
            INSTRUMENTAL
            <i aria-hidden="true" />
          </a>
          <br />
          <small>Clinical integrity. Operational clarity. Sustainable performance.</small>
        </div>
        <div className="footer-links">
          <a href="#offers">How We Work</a>
          <a href="#protocols">Protocols</a>
          <a href="#business">Business Value</a>
          <Link href={drJoy.home}>Dr. Joy, RDH</Link>
          {/* The design's "#top" is its sticky header, which a jump cannot scroll to; the page wrapper can. */}
          <a href="#ins-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
