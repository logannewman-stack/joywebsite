import Image from "next/image";

/**
 * Inside a P3 workshop (white): Try it / Refine it / Take it back. The three stages advance
 * on their own every 8.5 seconds with a progress line and a pause control; choosing a stage
 * holds it. Below, an exhibitor's words.
 */
export function EducationWorkshop() {
  return (
    <section className="the-room v22-workshop" id="in-the-room">
      <div className="dj-wrap">
        <div className="v22-feature">
          <div className="v22-copy">
            <span className="dj-label">Inside a P3 workshop</span>
            <h2 className="the-room-title">
              Less watching.
              <br />
              <span>More doing.</span>
            </h2>
            <p className="v22-intro">
              Every P3 environment is built around participation. The details evolve with the room, the clinical topics, and the people
              attending.
            </p>
            <div className="v22-stages" aria-label="Explore the learning process">
              <button className="v22-step active" type="button" aria-pressed="true" data-stage="0">
                <span>Try it.</span>
              </button>
              <button className="v22-step" type="button" aria-pressed="false" data-stage="1">
                <span>Refine it.</span>
              </button>
              <button className="v22-step" type="button" aria-pressed="false" data-stage="2">
                <span>Take it back.</span>
              </button>
            </div>
            <div className="v22-descriptions">
              <p className="v22-description active" aria-hidden="false">
                Work directly with instruments, equipment, and products. Move from hearing about a technique to feeling how it works.
              </p>
              <p className="v22-description" aria-hidden="true">
                Ask questions, compare approaches, receive feedback, and make deliberate adjustments to your technique.
              </p>
              <p className="v22-description" aria-hidden="true">
                Connect practical skills with real patients, everyday workflows, and your role in the larger healthcare team.
              </p>
            </div>
            <div className="v22-control">
              <div className="v22-progress" aria-hidden="true">
                <span />
              </div>
              <button className="v22-toggle" type="button" aria-pressed="false" aria-label="Pause automatic transitions">
                Pause <span aria-hidden="true">❚❚</span>
              </button>
            </div>
          </div>
          <div className="v22-visual">
            <Image
              className="v22-photo active"
              src="/media/education/workshop-try-it.jpg"
              alt="Dr. Joy demonstrating a clinical technique to workshop participants"
              aria-hidden="false"
              width={1080}
              height={1350}
              quality={90}
              sizes="(max-width: 760px) 100vw, (max-width: 1500px) 50vw, 750px"
            />
            <Image
              className="v22-photo"
              src="/media/education/workshop-refine-it.jpg"
              alt="Participants observing and refining clinical skills"
              aria-hidden="true"
              width={990}
              height={650}
              quality={90}
              sizes="(max-width: 760px) 100vw, (max-width: 1500px) 60vw, 900px"
            />
            <Image
              className="v22-photo"
              src="/media/education/workshop-take-it-back.jpg"
              alt="A P3 workshop audience learning together"
              aria-hidden="true"
              width={1400}
              height={583}
              quality={90}
              sizes="(max-width: 760px) 100vw, (max-width: 1500px) 60vw, 900px"
            />
          </div>
        </div>
        <div aria-label="Exhibitor perspective" className="p14-spot p14-left">
          <div className="p14-side">
            <span className="dj-label dj-label--plain p14-label">Exhibitor perspective</span>
            <figure className="p13-inline-quote reveal">
              <blockquote>
                “One of my main takeaways is that everyone, whether they were an attendee, staff, lecturer, or proctor worked in unison with
                each other to provide a “safe space” for all.”
              </blockquote>
              <figcaption>Dovetta Johnson | P3 Exhibitor</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
