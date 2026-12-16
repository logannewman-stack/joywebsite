import Image from "next/image";
import Link from "next/link";
import { links, mailto, pages, site, social } from "@/content/site";
import logo from "@/assets/dr-joy-rdh-logo.png";
import { InquiryButton } from "@/components/inquiry/InquiryProvider";
import { FooterFinale } from "./FooterFinale";
import { Newsletter } from "./Newsletter";
import { zoomed } from "@/lib/image-sizes";

/**
 * The one footer for all six pages: the Signature Finale (approved December 3).
 * The composition, wording and signature artwork are Dr. Joy's; FooterFinale
 * plays the reveal; Newsletter sends to GoHighLevel and says plainly when it
 * isn't connected; the Work Together links open their forms in the inquiry panel.
 */
export function Footer() {
  // Home first, then the order the approved footer lists them in.
  const order = ["/", "/speaking", "/hands-on-education", "/industry-collaborations", "/insights", "/meet-dr-joy"];
  const footerPages = order.map((href) => pages.find((p) => p.href === href)!);

  return (
    <footer className="signature-finale" aria-label="Site footer" id="site-footer">
      <div className="dj-wrap sf-wrap">
        <div className="sf-grid">
          <div className="sf-news sf-column">
            <span className="sf-label">STAY CONNECTED</span>
            <h2>From Dr. Joy</h2>
            <p>Clinical perspectives, upcoming education, and news from my work.</p>
            <Newsletter />
          </div>
          <div className="sf-column">
            <nav className="sf-links" aria-label="Footer pages">
              <strong className="sf-label">PAGES</strong>
              {footerPages.map((page) => (
                <Link key={page.href} href={page.href}>
                  {page.label}
                </Link>
              ))}
            </nav>
            {/* Dr. Joy's Instrumental punch list (December 13), item 14: social links in plain text. */}
            <nav className="sf-links sf-social" aria-label="Social media">
              <strong className="sf-label">FOLLOW</strong>
              {social.map((profile) => (
                <a key={profile.href} href={profile.href} target="_blank" rel="noopener noreferrer">
                  {profile.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>
          <nav className="sf-column sf-links" aria-label="Work together">
            <strong className="sf-label">WORK TOGETHER</strong>
            {/* Each opens its form in the inquiry panel; without scripts, an email with the subject. */}
            <InquiryButton variant="plain" topic="speaking" href={mailto("Speaking inquiry")}>
              Speaking inquiry
            </InquiryButton>
            <InquiryButton variant="plain" topic="p3_conference" href={mailto("P3 conference inquiry")}>
              P3 for your conference
            </InquiryButton>
            <Link href="/hands-on-education">Attend a P3 event</Link>
            <InquiryButton variant="plain" topic="partnership" href={mailto("Industry partnership")}>
              Industry partnership
            </InquiryButton>
            <InquiryButton variant="plain" topic="clinical_launch" href={mailto("Clinical launch strategy")}>
              Clinical launch strategy
            </InquiryButton>
            <a href={links.instrumental}>
              Consulting at Instrumental <span aria-hidden="true">↗</span>
            </a>
            <a className="sf-email" href={mailto()}>
              {site.email}
            </a>
          </nav>
        </div>
        <div className="sf-finale">
          <div className="sf-logo">
            <Image src={logo} alt="Dr. Joy RDH" sizes={zoomed(650, "(max-width: 800px) 72vw")} />
            <span className="sf-light" aria-hidden="true" />
          </div>
          <a className="sf-up" href="#top" aria-label="Back to top">
            <span className="sf-up-text" aria-hidden="true">
              BACK TO TOP
            </span>
            <span className="sf-up-circle" aria-hidden="true">
              ↑
            </span>
          </a>
        </div>
        <div className="sf-bottom">
          <span>© 2026 Dr. Joy RDH. All rights reserved.</span>
        </div>
      </div>
      <FooterFinale />
    </footer>
  );
}
