/**
 * The illustrative operating picture. Inputs, wording and disclaimers are the approved
 * design's; the results shown here are the figures its formula gives for the default
 * inputs, and the behaviour recalculates them as the visitor types. Nothing is submitted.
 */
export function Calculator() {
  return (
    <div className="model" id="calculator">
      <div className="model-header">
        <div>
          <div className="tag">Try the numbers / illustrative operating picture</div>
          <h3>What could better productivity look like?</h3>
          <p>
            Start with what the department collects and costs today. Then test a hypothetical improvement in collections{" "}
            <strong>alongside the additional expenses needed to support it</strong>. The objective is not cheaper care or more work from the
            team.
          </p>
        </div>
        <div className="model-mark">Live, editable illustration</div>
      </div>
      <div className="model-columns">
        <form id="hygieneModel" autoComplete="off">
          <div className="calc-section-label">
            <span>01</span> THE CURRENT OPERATING PICTURE
          </div>
          <div className="model-fields">
            <div className="field">
              <label htmlFor="weekly">Completed hygiene visits / week</label>
              <input type="number" id="weekly" name="weekly" defaultValue="100" min="0" max="5000" step="1" />
              <small>Completed care, not booked slots</small>
            </div>
            <div className="field">
              <label htmlFor="avg">Average collections / visit ($)</label>
              <input type="number" id="avg" name="avg" defaultValue="200" min="0" max="10000" step="5" />
              <small>Collected, not produced</small>
            </div>
            <div className="field">
              <label htmlFor="weeks">Operating weeks / year</label>
              <input type="number" id="weeks" name="weeks" defaultValue="48" min="1" max="52" step="1" />
              <small>Use actual clinical weeks</small>
            </div>
            <div className="field">
              <label htmlFor="cost">Modeled department expense ratio (%)</label>
              <input type="number" id="cost" name="cost" defaultValue="85" min="0" max="120" step="1" />
              <small>Operating costs / collections</small>
            </div>
          </div>
          <div className="calc-section-label second">
            <span>02</span> A POSSIBLE PRODUCTIVITY IMPROVEMENT
          </div>
          <p className="calc-context">
            Explore a change in collections through appropriate care, workflow, existing capacity, or better execution. Include the{" "}
            <em>additional expense required</em> to support that change. These are your scenario assumptions, not an Instrumental forecast.
          </p>
          <div className="model-fields">
            <div className="field">
              <label htmlFor="growthCollections">Additional annual collections ($)</label>
              <input
                type="number"
                id="growthCollections"
                name="growthCollections"
                defaultValue="100000"
                min="0"
                max="10000000"
                step="5000"
              />
              <small>Hypothetical, not a growth promise</small>
            </div>
            <div className="field">
              <label htmlFor="growthExpenses">Additional annual operating expenses ($)</label>
              <input type="number" id="growthExpenses" name="growthExpenses" defaultValue="25000" min="0" max="10000000" step="1000" />
              <small>Necessary staffing, supplies, services, etc.</small>
            </div>
          </div>
          <div className="care-note">
            <span className="care-note-dot" aria-hidden="true" />
            <div>
              <strong>Our standard is appropriate care, not the lowest cost.</strong> We do not model revenue from unnecessary treatment,
              reducing clinically necessary time, or substituting inferior instruments or supplies.
            </div>
          </div>
          <details className="model-secondary">
            <summary>Optional: explore practice-wide EBITDA and valuation sensitivity</summary>
            <p className="fine calc-optional-intro">
              Not every dollar of additional department contribution becomes sustainable practice adjusted EBITDA. Change the assumption
              below to explore a possible range, not a prediction.
            </p>
            <div className="model-fields">
              <div className="field">
                <label htmlFor="flowPct">Assumed EBITDA flow-through (%)</label>
                <input type="number" id="flowPct" name="flowPct" defaultValue="60" min="0" max="100" step="5" />
                <small>Illustrative portion of contribution change</small>
              </div>
              <div className="field">
                <label htmlFor="multiple">Hypothetical EBITDA multiple</label>
                <input type="number" id="multiple" name="multiple" defaultValue="5" min="1" max="15" step="0.5" />
                <small>Not a market valuation assessment</small>
              </div>
            </div>
          </details>
        </form>
        <div className="results" aria-live="polite" aria-atomic="false">
          <div className="tag">Illustrative hygiene department comparison</div>
          <div className="scenario-block current">
            <div className="scenario-label">
              <span>01 / CURRENT</span>
              <span id="currentMargin" className="scenario-margin">
                15.0% contribution
              </span>
            </div>
            <div className="scenario-fin-row">
              <span>Annual hygiene collections</span>
              <strong id="annualCollections">$960,000</strong>
            </div>
            <div className="scenario-fin-row">
              <span>Modeled operating expenses</span>
              <strong id="annualExpenses">$816,000</strong>
            </div>
            <div className="scenario-fin-row contribution">
              <span>Department contribution*</span>
              <strong id="deptContribution">$144,000</strong>
            </div>
          </div>
          <div className="scenario-divider">
            <span>WHAT CHANGES?</span>
            <span aria-hidden="true">↓</span>
          </div>
          <div className="scenario-block improved">
            <div className="scenario-label">
              <span>02 / IMPROVEMENT SCENARIO</span>
              <span id="improvedMargin" className="scenario-margin">
                20.7% contribution
              </span>
            </div>
            <div className="scenario-fin-row">
              <span>Illustrative annual collections</span>
              <strong id="improvedCollections">$1,060,000</strong>
            </div>
            <div className="scenario-fin-row">
              <span>Illustrative operating expenses</span>
              <strong id="improvedExpenses">$841,000</strong>
            </div>
            <div className="scenario-fin-row contribution">
              <span>Department contribution*</span>
              <strong id="improvedContribution">$219,000</strong>
            </div>
          </div>
          <div className="gain-highlight">
            <span>Change in department contribution*</span>
            <strong id="contributionChange">+$75,000</strong>
            <small id="growthExplanation">+$100,000 collections with +$25,000 in additional operating expenses.</small>
          </div>
          <div className="results-sub">
            <div className="tag">Optional practice-value sensitivity</div>
            <div className="value-pair">
              <div>
                <span>Hypothetical change in practice adjusted EBITDA</span>
                <strong id="ebitdaChange">+$45,000</strong>
              </div>
              <div>
                <span>Illustrative enterprise value sensitivity</span>
                <strong id="valueChange">+$225,000</strong>
              </div>
            </div>
            <div className="result-foot" id="evSensitivity">
              Assuming 60% of the departmental contribution change translates into sustainable practice adjusted EBITDA and a hypothetical
              5x multiple. This is a sensitivity illustration, not a valuation, forecast, or guaranteed outcome.
            </div>
          </div>
          <div className="result-foot">
            {
              "*Department-level operating contribution is not practice adjusted EBITDA. Expenses are modeled, not audited, and may exclude or allocate costs differently than the practice's accounting records."
            }
          </div>
        </div>
      </div>
      <p className="model-disclaimer">
        For education only. Figures are hypothetical, not a clinical recommendation, forecast, projected return, guaranteed result, or
        valuation. Improvements depend on actual clinical need, team capacity, patient preferences, payer mix, collections, appropriate
        investment, and practice-wide finances. Necessary expenditures should not be avoided just to improve a displayed margin.
      </p>
    </div>
  );
}
