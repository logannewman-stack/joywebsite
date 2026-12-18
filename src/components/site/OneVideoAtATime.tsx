"use client";

import { useEffect } from "react";

/**
 * One video at a time, on every page (Dr. Joy, December 18): starting a video
 * pauses any other that is playing, such as a participant's and a dentist's
 * testimonial on Hands-On Education, or the speaker reel on Speaking. Silent
 * videos without controls (a moving background, should one be added) are left
 * alone. A video's "play" event does not bubble, so this listens on the way down.
 */
export function OneVideoAtATime() {
  useEffect(() => {
    const quiet = (media: HTMLMediaElement) => media.muted && !media.controls;
    const onPlay = (event: Event) => {
      const started = event.target;
      if (!(started instanceof HTMLMediaElement) || quiet(started)) return;
      document.querySelectorAll<HTMLMediaElement>("video, audio").forEach((media) => {
        if (media !== started && !media.paused && !quiet(media)) media.pause();
      });
    };
    document.addEventListener("play", onPlay, true);
    return () => document.removeEventListener("play", onPlay, true);
  }, []);
  return null;
}
