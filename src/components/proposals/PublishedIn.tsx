"use client";

import { Fragment, useState } from "react";

/** The publications, in the order of Dr. Joy's December 6 list (the row loops, so it has no first or last). */
const publications = [
  "RDH Magazine",
  "Compendium of Continuing Education in Dentistry",
  "Inside Dentistry",
  "Inside Dental Hygiene",
  "Dental Product Shopper",
  "Dimensions of Dental Hygiene",
  "Journal of Dental Hygiene",
  "Dental Economics",
  "Dentaltown",
];

/** The last name is a book title, set in italics. */
const book = "Infection Control in the Dental Office in the Era of COVID-19";

function Names({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="pz-pub-names" aria-hidden={hidden || undefined}>
      {publications.map((name) => (
        <Fragment key={name}>
          <li>{name}</li>
          <li className="pz-pub-mark" aria-hidden="true" />
        </Fragment>
      ))}
      <li>
        <em>{book}</em>
      </li>
      <li className="pz-pub-mark" aria-hidden="true" />
    </ul>
  );
}

/**
 * Proposal "publications" (src/content/proposals.ts), as Dr. Joy's mockup sets it: under Home's
 * opening band, the publications she has written for run slowly past in a loop, with a Pause button.
 * With reduced motion the names stand still and wrap. Hidden until the proposal is on
 * (src/styles/proposals.css).
 */
export function PublishedIn() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="pz-pub" aria-labelledby="pz-pub-label">
      <div className="dj-wrap">
        <div className="pz-pub-head">
          <p className="dj-label pz-pub-label" id="pz-pub-label">
            Published in
          </p>
          <button type="button" className="pz-pub-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            {paused ? "Play" : "Pause"}
          </button>
        </div>
        <div className="pz-pub-track" data-paused={paused || undefined}>
          <div className="pz-pub-window">
            <div className="pz-pub-run">
              <Names />
              <Names hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
