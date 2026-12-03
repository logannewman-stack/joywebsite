import Image from "next/image";

/** Opening: the promise, the two ways in, and the animated P3 mark with its three components. */
export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="ins-hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <div className="tag">Dental hygiene clinical and business advisory</div>
          <h1 className="serif" id="ins-hero-title">
            Build the business <em>within</em> the business.
          </h1>
          <p className="lead">
            Instrumental helps dental practices and DSOs strengthen the hygiene department through clinical strategy, operational clarity,
            and the P3 Growth System.
          </p>
          <p className="hero-keyline">
            We align <b>profitability, performance, and protocols</b> to protect the <b>patient, the provider, and the practice.</b>
          </p>
          <div className="hero-actions">
            <a className="btn" href="#offers">
              See How We Work <span aria-hidden="true">→</span>
            </a>
            <a className="btn secondary" href="#p3">
              Explore the P3 Growth System
            </a>
          </div>
          <div className="hero-footnote">
            Founded by Dr. Joy Void-Holmes, DHSc, RDH
            <br />
            Built for independent practices, groups, and DSOs
          </div>
        </div>
        <div className="hero-art" aria-label="Three connected components of the P3 Growth System">
          <svg className="hero-flow" viewBox="0 0 530 500" role="presentation" aria-hidden="true">
            <defs>
              <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#bfd9c1" />
                <stop offset="1" stopColor="#008361" />
              </linearGradient>
            </defs>
            <circle cx="260" cy="245" r="185" fill="none" stroke="#d8e7da" />
            <circle cx="260" cy="245" r="145" fill="none" stroke="#d0ddcf" strokeDasharray="3 7" />
            <path
              className="trace"
              d="M121 119 Q230 17 383 128 Q482 225 343 389 Q214 482 101 314 Q72 233 121 119Z"
              fill="none"
              stroke="url(#hg)"
              strokeWidth="2.5"
            />
            <path d="M138 134 L262 245 L404 169 M262 245 L281 388" fill="none" stroke="#bacabb" strokeWidth="1.4" />
            <circle className="pulse" cx="120" cy="119" r="6" fill="#008361" />
            <circle cx="405" cy="168" r="5" fill="#b6a174" />
            <circle className="pulse" cx="281" cy="389" r="6" fill="#008361" />
          </svg>
          <div className="hero-logo">
            <Image src="/media/instrumental/p3-logo.png" alt="Original P3 logo" width={176} height={122} loading="eager" unoptimized />
          </div>
          <div className="hero-chip hc1">
            <span>Foundation</span>
            <strong>Protocols</strong>
          </div>
          <div className="hero-chip hc2">
            <span>Capability</span>
            <strong>Performance</strong>
          </div>
          <div className="hero-chip hc3">
            <span>Integrated value</span>
            <strong>Profitability</strong>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="shell">
          <div className="promise">
            Protect the <span>patient</span>. Protect the <span>provider</span>. Protect the <span>practice</span>.
          </div>
          <div className="scroll-cue">Explore the story ↓</div>
        </div>
      </div>
    </section>
  );
}
