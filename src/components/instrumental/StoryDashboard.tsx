/**
 * Four story steps beside a demo dashboard. The dashboard is rendered in its first
 * state (step 01, as the design's script sets it on load); the behaviour swaps the
 * figures when another step is chosen or scrolled into view.
 */
export function StoryDashboard() {
  return (
    <div className="story">
      <div className="story-list" id="storySteps">
        <div className="story-step is-active" role="button" tabIndex={0} data-stage="0" aria-label="Explore the schedule view">
          <div className="story-number">01 / THE FAMILIAR KPI</div>
          <h3>Activity is not the whole picture.</h3>
          <p>
            {
              "Appointments, available chair time, and average visit value tell you how busy the department is. They don't tell you what the department costs to operate."
            }
          </p>
        </div>
        <div className="story-step" role="button" tabIndex={0} data-stage="1" aria-label="Explore collections view">
          <div className="story-number">02 / WHAT IS COLLECTED</div>
          <h3>Production is not collections.</h3>
          <p>Adjustments, incomplete follow-through, and the reality of collected revenue matter more than a production headline alone.</p>
        </div>
        <div className="story-step" role="button" tabIndex={0} data-stage="2" aria-label="Explore expense load view">
          <div className="story-number">03 / WHAT IT COSTS</div>
          <h3>The expense side changes the story.</h3>
          <p>
            Labor, appropriate clinical resources, allocated expenses, and workflow choices influence what remains. Lower-quality products
            or less time for necessary care are not the answer.
          </p>
        </div>
        <div className="story-step" role="button" tabIndex={0} data-stage="3" aria-label="Explore EBITDA view">
          <div className="story-number">04 / WHAT REMAINS</div>
          <h3>That is where strategic consulting begins.</h3>
          <p>
            The question is whether sound clinical systems and productive workflows can improve contribution without expenses rising at the
            same rate. Practice EBITDA and enterprise value require a wider analysis.
          </p>
        </div>
      </div>
      <aside className="story-panel" aria-live="polite" aria-atomic="true">
        <div className="dash-top">
          <div className="dash-brand">INSTRUMENTAL / HYGIENE INTELLIGENCE</div>
          <div className="dash-live">DEMO VIEW</div>
        </div>
        <div className="dash-label" id="dashLabel">
          01 / HYGIENE VOLUME
        </div>
        <h3 className="dash-title" id="dashTitle">
          A full schedule can hide the gap.
        </h3>
        <div className="dash-dek" id="dashDek">
          The activity numbers most owners already know.
        </div>
        <div className="dash-big">
          <strong id="dashBig">120 visits</strong>
          <span id="dashUnit">completed per week / illustration</span>
        </div>
        <div className="mini-bars">
          <div className="mini-line">
            <span className="name" id="barLabel0">
              Appointments completed
            </span>
            <span className="value" id="barValue0">
              120
            </span>
            <div className="bar">
              <div className="fill" id="barFill0" style={{ width: "84%" }} />
            </div>
          </div>
          <div className="mini-line">
            <span className="name" id="barLabel1">
              Open appointment capacity
            </span>
            <span className="value" id="barValue1">
              18
            </span>
            <div className="bar">
              <div className="fill" id="barFill1" style={{ width: "26%" }} />
            </div>
          </div>
          <div className="mini-line">
            <span className="name" id="barLabel2">
              Operating costs
            </span>
            <span className="value" id="barValue2">
              Not shown
            </span>
            <div className="bar">
              <div className="fill" id="barFill2" style={{ width: "35%" }} />
            </div>
          </div>
        </div>
        <div className="dash-footer" id="dashFooter">
          High volume alone cannot establish a strong operating margin.
        </div>
        <div className="dash-steps" aria-hidden="true">
          <i className="on" />
          <i />
          <i />
          <i />
        </div>
      </aside>
    </div>
  );
}
