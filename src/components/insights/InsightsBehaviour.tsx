"use client";

import { useBehaviour, type Init } from "@/lib/behaviour";

/**
 * The Insights page's scripts, ported from the approved design:
 * entrances as blocks scroll into view, and the Published Work filter.
 * Added since: the waveform's pause button, and the featured episode's cover
 * frame that becomes the player when the visitor presses play.
 */
const init: Init = (root, scope) => {
  // Entrances: each block fades up once, when 7% of it is on screen (the design's threshold).
  scope.reveal(root.querySelectorAll(".reveal"), "on", { threshold: 0.07 });

  // The featured recording wipes in from the top. While it waits it is clipped away
  // entirely, which hides it from the observer in Chromium, so its row is watched instead.
  const portrait = root.querySelector<HTMLElement>(".img-reveal");
  const row = portrait?.parentElement;
  if (portrait && row) {
    if ("IntersectionObserver" in window) {
      const observer = scope.observe(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          portrait.classList.add("on");
          observer.disconnect();
        },
        { threshold: 0.07 },
      );
      observer.observe(row);
    } else {
      portrait.classList.add("on");
    }
  }

  // Published Work filter: All / Articles / Book Chapters.
  const filters = [...root.querySelectorAll<HTMLButtonElement>(".is-filter")];
  const works = [...root.querySelectorAll<HTMLElement>(".is-work")];
  const chapters = [...root.querySelectorAll<HTMLElement>(".ins-book-feature")];
  const show = (selected: string) => {
    filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter.dataset.show === selected)));
    works.forEach((work) => {
      work.hidden = selected === "chapter" || (selected !== "all" && work.dataset.type !== selected);
    });
    chapters.forEach((block) => {
      block.hidden = selected === "article";
    });
  };
  filters.forEach((filter) => scope.on(filter, "click", () => show(filter.dataset.show ?? "all")));
  scope.add(() => show("all"));

  // Waveform pause button (pressed = paused).
  const wave = root.querySelector<HTMLElement>(".ins-wave-row");
  const toggle = wave?.querySelector<HTMLButtonElement>(".ins-wave-toggle");
  if (wave && toggle) {
    const pause = (paused: boolean) => {
      wave.classList.toggle("is-paused", paused);
      toggle.setAttribute("aria-pressed", String(paused));
    };
    scope.on(toggle, "click", () => pause(toggle.getAttribute("aria-pressed") !== "true"));
    scope.add(() => pause(false));
  }

  // The featured episode: its cover frame until the visitor presses play (on the frame
  // or the button beside it), then the player in the frame's place, already playing.
  // A modified click on the frame still opens the recording's own page.
  const shell = root.querySelector<HTMLElement>("[data-player]");
  const poster = shell?.querySelector<HTMLElement>(".ins-poster");
  if (shell && poster) {
    let player: HTMLIFrameElement | null = null;
    const play = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!player) {
        player = document.createElement("iframe");
        player.src = `${shell.dataset.player}?autoplay=1&rel=0`;
        player.title = shell.dataset.playerTitle ?? "";
        player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        player.allowFullscreen = true;
        player.referrerPolicy = "strict-origin-when-cross-origin";
        shell.append(player);
        poster.hidden = true;
        shell.classList.add("is-playing");
      }
      player.focus();
    };
    root.querySelectorAll("[data-play-episode]").forEach((trigger) => scope.on(trigger, "click", play));
    // Leave the page as it was served: the cover frame, no player.
    scope.add(() => {
      player?.remove();
      player = null;
      poster.hidden = false;
      shell.classList.remove("is-playing");
    });
  }
};

export function InsightsBehaviour() {
  useBehaviour("pg-insights", init);
  return null;
}
