/** The thin band under the hero: what P3 covers, and who created it. */
export function EducationStatement() {
  return (
    <div className="statement-band">
      <div className="dj-wrap statement-inner">
        <p>
          Clinical skills <span className="statement-sep">/</span> New technology <span className="statement-sep">/</span> Professional
          confidence
        </p>
        {/* The line is set in capitals; the credential keeps its own lowercase c (Dr. Joy, December 7). */}
        <p className="statement-detail">
          Created by Dr. Joy Void-Holmes, <span className="statement-credential">DHSc</span>, RDH
        </p>
      </div>
    </div>
  );
}
