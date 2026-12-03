import { FaqClinical } from "./FaqClinical";
import { FaqEngagement } from "./FaqEngagement";
import { FaqFinancial } from "./FaqFinancial";

/** "The questions worth asking": twenty questions in three groups, each a native details/summary. */
export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faqHeading">
      <div className="shell faq-grid">
        <div className="faq-side">
          <div className="tag">Straight answers / before you invest again</div>
          <h2 id="faqHeading">The questions worth asking.</h2>
          <div className="gold-rule" />
          <p className="fine">
            You have heard the presentations, learned the KPIs, and perhaps invested in consulting before. Here are the questions that
            matter when the objective is a stronger hygiene department—not simply a busier one.
          </p>
          <div className="faq-shortcuts" aria-label="Jump to a FAQ topic">
            <a href="#faq-financial">{"Business & EBITDA"}</a>
            <a href="#faq-clinical">{"Clinical & protocols"}</a>
            <a href="#faq-engagement">Working together</a>
          </div>
          <div className="faq-side-action">
            <span>Know what you need?</span>
            <a href="#offers">
              Go to How We Work <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="faq-groups">
          <FaqFinancial />
          <FaqClinical />
          <FaqEngagement />
          <div className="faq-endnote">
            Prefer to compare services rather than read every answer?{" "}
            <a href="#offers" className="faq-inline-link">
              Explore Protocols, Performance, and Profitability
            </a>{" "}
            and download the engagement briefs.
          </div>
        </div>
      </div>
    </section>
  );
}
