/** A black interlude: one attendee's words, set large. */
export function Attendee() {
  return (
    <section className="speaker-interlude attendee" id="attendee">
      <div className="container motion-reveal">
        <span aria-hidden="true" className="interlude-quote">
          “
        </span>
        <blockquote>
          This was an amazing course and she added a mental rest in between all the information while providing plenty of room for questions
          and participation.
        </blockquote>
        <div className="interlude-credit">ANONYMOUS COURSE EVALUATION</div>
      </div>
    </section>
  );
}
