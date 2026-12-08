import { DHSc } from "@/components/site/DHSc";

/** The thin band under the hero: what P3 covers, and who created it. */
export function EducationStatement() {
  return (
    <div className="statement-band">
      <div className="dj-wrap statement-inner">
        <p>
          Clinical skills <span className="statement-sep">/</span> New technology <span className="statement-sep">/</span> Professional
          confidence
        </p>
        <p className="statement-detail">
          Created by Dr. Joy Void-Holmes, <DHSc />, RDH
        </p>
      </div>
    </div>
  );
}
