import type { Scope } from "@/lib/behaviour";
import type { JourneyItem } from "../Journey";

/** Without a place to turn to (e.g. an online engagement), the globe faces North America. */
const HOME: [number, number] = [38, -95];
/** Ms per card while the row drifts on its own (Dr. Joy's preview: 9.8 s). */
const DRIFT_MS = 9800;
/** A chosen card glides to the centre in this long. */
const GLIDE_MS = 780;
/** After a choice the row waits this long before drifting again. */
const HOLD_MS = 6800;
/** The globe's turn to a new city. */
const SPIN_MS = 1480;
/** The bead's trip along the route line. */
const BEAD_MS = 13000;

const smooth = (u: number) => u * u * (3 - 2 * u);
const mod = (a: number, n: number) => ((a % n) + n) % n;
const rad = Math.PI / 180;

/** Builds an element with a class and text (the sheet's words are only ever set as text). */
function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

/**
 * "Next up for Dr. Joy" (Journey.tsx), after Dr. Joy's preview: the row of destination cards
 * drifts slowly, the card nearest the centre is the chosen one (in colour), and the hub under it
 * shows its city and event while the globe turns to it.
 *
 * The row holds still while pointed at, focused, dragged, while a dialog is open, for a while
 * after a choice, when paused, and always under reduced motion (choices then jump). With three
 * or more engagements it loops; with one or two it simply sits centred. Everything runs only
 * while the section is on screen.
 */
export function initJourney(root: HTMLElement, scope: Scope) {
  const section = root.querySelector<HTMLElement>(".sj");
  const dataNode = section?.querySelector("#sj-data");
  const rail = section?.querySelector<HTMLElement>(".sj-rail");
  const track = section?.querySelector<HTMLElement>(".sj-track");
  const canvas = section?.querySelector<HTMLCanvasElement>(".sj-globe canvas");
  const dialog = section?.querySelector<HTMLDialogElement>("#sj-dialog");
  const dialogBody = dialog?.querySelector<HTMLElement>(".sj-dialog-body");
  const placeBox = section?.querySelector<HTMLElement>("[data-sj-place]");
  const eventBox = section?.querySelector<HTMLElement>("[data-sj-event]");
  const path = section?.querySelector<SVGPathElement>(".sj-route path");
  const bead = section?.querySelector<HTMLElement>(".sj-bead");
  if (!section || !dataNode || !rail || !track || !canvas || !dialog || !dialogBody || !placeBox || !eventBox || !path || !bead) return;

  let parsed: { items: JourneyItem[]; years: string[] };
  try {
    parsed = JSON.parse(dataNode.textContent || "");
  } catch {
    return;
  }
  const items = parsed.items;
  const n = items.length;
  if (!n) return;
  const reduced = scope.reduced();
  const loop = n >= 3;

  /* ---- The row: one copy of the cards before and after, so it can keep moving one way ---- */
  const originals = [...track.children] as HTMLElement[];
  const copies: HTMLElement[] = [];
  if (loop) {
    const copy = (li: HTMLElement) => {
      const c = li.cloneNode(true) as HTMLElement;
      c.setAttribute("aria-hidden", "true");
      c.inert = true;
      copies.push(c);
      return c;
    };
    track.prepend(...originals.map(copy));
    track.append(...originals.map(copy));
  }
  const cards = [...track.querySelectorAll<HTMLButtonElement>(".sj-card")];
  const base = loop ? n : 0;
  section.classList.add("is-live");
  scope.add(() => {
    copies.forEach((c) => c.remove());
    section.classList.remove("is-live");
    track.style.transform = "";
  });

  let step = 0;
  let gap = 20;
  const measure = () => {
    // Layout pixels (offsetWidth), which is what the transform moves in, also under the large-screen zoom.
    gap = parseFloat(getComputedStyle(track).columnGap) || 20;
    step = cards[base].offsetWidth + gap;
  };

  /* ---- State ---- */
  let pos = base;
  let target: number | null = null;
  let origin = pos;
  let elapsed = 0;
  let hold = 0;
  let k = -1;
  let paused = reduced || !loop;
  let hover = false;
  let focusIn = false;
  let drag: { x: number; t: number; dx: number; p: number; globe: boolean; lon: number; moved: boolean } | null = null;
  let suppressClick = false;
  let phase = 0;
  let last = 0;
  let ready = false;

  /* ---- The globe ---- */
  let land: number[][] | null = null;
  let dots: Float32Array | null = null; // [sinLat, cosLat, lon] per dot
  let lon = HOME[1];
  let lat = HOME[0];
  let fromLon = lon;
  let fromLat = lat;
  let toLon = lon;
  let toLat = lat;
  let spin = 1;
  let dirty = true;
  const ctx = canvas.getContext("2d");
  let size = 0;
  let dpr = 1;

  const sizeCanvas = () => {
    const box = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const px = Math.round(box.width * dpr);
    if (px && px !== size) {
      size = px;
      canvas.width = canvas.height = px;
      dirty = true;
    }
  };

  const loadLand = () => {
    if (land) return;
    land = [];
    import("./globe-land")
      .then(({ LAND }) => {
        const flat: number[] = [];
        LAND.forEach(([la, ...lons]) => {
          const s = Math.sin(la * rad);
          const c = Math.cos(la * rad);
          lons.forEach((lo) => flat.push(s, c, lo));
        });
        land = LAND;
        dots = new Float32Array(flat);
        dirty = true;
        wake();
      })
      .catch(() => {
        // Without the map the globe still turns: a dark sphere, its lines and the city.
      });
  };

  const drawGlobe = () => {
    if (!ctx || !size) return;
    const c = size / 2;
    const R = size * 0.452;
    const sLat = Math.sin(lat * rad);
    const cLat = Math.cos(lat * rad);
    const project = (sinA: number, cosA: number, lo: number): [number, number, number] => {
      const h = (lo - lon) * rad;
      const ch = Math.cos(h);
      return [c + R * cosA * Math.sin(h), c - R * (sinA * cLat - cosA * sLat * ch), sinA * sLat + cosA * cLat * ch];
    };
    const at = (la: number, lo: number) => project(Math.sin(la * rad), Math.cos(la * rad), lo);
    const disc = (x: number, y: number, r: number, color: string | CanvasGradient) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    ctx.clearRect(0, 0, size, size);
    // The sphere, lit from the upper left.
    const glow = ctx.createRadialGradient(c - R * 0.25, c - R * 0.4, R * 0.03, c, c, R);
    glow.addColorStop(0, "#4a4845");
    glow.addColorStop(1, "#0f0f0f");
    disc(c, c, R, glow);

    // Lines of latitude and longitude, faint.
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = Math.max(1, size / 560);
    const line = (pts: Array<[number, number, number]>) => {
      ctx.beginPath();
      let pen = false;
      for (const [x, y, z] of pts) {
        if (z > 0) {
          if (pen) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        pen = z > 0;
      }
      ctx.stroke();
    };
    for (let la = -60; la <= 60; la += 30) line(Array.from({ length: 121 }, (_, i) => at(la, i * 3)));
    for (let lo = 0; lo < 360; lo += 30) line(Array.from({ length: 61 }, (_, i) => at(i * 3 - 90, lo)));

    // Land, as dots that fade toward the edge.
    if (dots) {
      const r = R * 0.0085;
      ctx.fillStyle = "#d8cfc2";
      for (let i = 0; i < dots.length; i += 3) {
        const [x, y, z] = project(dots[i], dots[i + 1], dots[i + 2]);
        if (z <= 0.02) continue;
        ctx.globalAlpha = 0.25 + 0.75 * z;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
    }

    // The other upcoming cities, small; the chosen one, lit.
    items.forEach((item, i) => {
      if (!item.latLon || i === k) return;
      const [x, y, z] = at(item.latLon[0], item.latLon[1]);
      if (z > 0) disc(x, y, R * 0.022, `rgba(220,199,157,${0.45 + 0.55 * z})`);
    });
    const chosen = items[k]?.latLon;
    if (chosen) {
      const [x, y, z] = at(chosen[0], chosen[1]);
      if (z > 0) {
        disc(x, y, R * 0.12, "rgba(220,199,157,0.32)");
        disc(x, y, R * 0.066, "#fff");
        disc(x, y, R * 0.048, "#9f8658");
        disc(x, y, R * 0.024, "#f3e4c2");
      }
    }

    // The gold ring around it.
    ctx.strokeStyle = "#c7a96f";
    ctx.lineWidth = Math.max(1.5, size / 370);
    ctx.beginPath();
    ctx.arc(c, c, R * 1.07, 0, Math.PI * 2);
    ctx.stroke();
  };

  /* ---- The hub and the cards follow the chosen engagement ---- */
  const swap = (box: HTMLElement, content: HTMLElement) => {
    if (ready) content.classList.add("sj-enter");
    box.replaceChildren(content);
  };
  const select = (i: number) => {
    if (i === k) return;
    k = i;
    const item = items[i];
    cards.forEach((card) => card.setAttribute("aria-pressed", String(Number(card.dataset.i) === i)));

    const place = el("div", "sj-place");
    place.append(el("small", undefined, `${item.when} · ${item.year}`), el("p", "sj-place-name", item.place));
    swap(placeBox, place);
    const event = el("div", "sj-event");
    if (item.format) event.append(el("small", undefined, item.format));
    event.append(el("p", "sj-event-name", item.name));
    if (item.session) event.append(el("p", "sj-event-session", item.session));
    swap(eventBox, event);

    const [tLat, tLon] = item.latLon ?? HOME;
    fromLon = lon;
    fromLat = lat;
    // The short way round.
    toLon = lon + ((((tLon - lon) % 360) + 540) % 360) - 180;
    toLat = Math.max(-50, Math.min(60, tLat));
    spin = reduced ? 1 : 0;
    if (reduced) {
      lon = toLon;
      lat = toLat;
    }
    dirty = true;
    wake();
  };

  /** Glides the row so card `j` (an index into `cards`) is in the centre, and chooses it. */
  const choose = (j: number) => {
    const clamped = loop ? j : Math.max(0, Math.min(n - 1, j));
    origin = pos;
    target = clamped;
    elapsed = 0;
    hold = HOLD_MS;
    select(mod(clamped - base, n));
    wake();
  };

  /* ---- The frame loop: only while the section is on screen and something moves ---- */
  let visible = false;
  let frame = 0;
  const place = () => {
    track.style.transform = `translate3d(${rail.clientWidth / 2 - (pos + 0.5) * step + gap / 2}px,0,0)`;
  };
  const moveBead = () => {
    const total = path.getTotalLength();
    const point = path.getPointAtLength(total * (reduced ? 0.5 : phase));
    bead.style.left = `${point.x / 12}%`;
    bead.style.top = `${(point.y / 52) * 100}%`;
  };

  const tick = (now: number) => {
    frame = 0;
    const dt = last ? Math.min(60, now - last) : 16;
    last = now;
    const open = dialog.open;
    const go = loop && !paused && !open && !hover && !drag && !focusIn && !document.hidden;
    if (!open && !drag) hold = Math.max(0, hold - dt);

    if (target !== null) {
      elapsed += dt;
      const u = reduced ? 1 : Math.min(1, elapsed / GLIDE_MS);
      pos = origin + (target - origin) * smooth(u);
      if (u === 1) target = null;
    } else if (go && !hold) {
      pos += dt / DRIFT_MS;
    }
    if (target === null && !drag) {
      if (loop) pos = base + mod(pos - base, n);
      const i = loop ? mod(Math.round(pos) - base, n) : Math.max(0, Math.min(n - 1, Math.round(pos)));
      select(i);
    }
    place();

    if (go) {
      phase = (phase + dt / BEAD_MS) % 1;
      moveBead();
    }

    if (!drag?.globe && spin < 1) {
      spin = Math.min(1, spin + dt / SPIN_MS);
      const q = smooth(spin);
      const arc = Math.sin(spin * Math.PI);
      lon = fromLon + (toLon - fromLon) * q + arc * 14;
      lat = fromLat + (toLat - fromLat) * q - arc * 10;
      dirty = true;
    }
    if (dirty) {
      dirty = false;
      drawGlobe();
    }

    const moving = go || target !== null || spin < 1 || drag !== null || hold > 0;
    if (visible && moving) frame = requestAnimationFrame(tick);
    else last = 0;
  };
  const wake = () => {
    if (visible && !frame) frame = requestAnimationFrame(tick);
  };
  scope.add(() => cancelAnimationFrame(frame));

  const io = scope.observe(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) {
        loadLand();
        sizeCanvas();
        dirty = true;
        wake();
      }
    },
    { rootMargin: "200px 0px" },
  );
  io.observe(section);

  /* ---- Controls ---- */
  const play = section.querySelector<HTMLButtonElement>("[data-sj-play]");
  const showPaused = () => {
    if (!play) return;
    play.classList.toggle("is-paused", paused);
    play.setAttribute("aria-label", paused ? "Play the moving destinations" : "Pause the moving destinations");
  };
  showPaused();
  scope.on(play, "click", () => {
    paused = !paused;
    hold = 0;
    showPaused();
    wake();
  });
  scope.on(section.querySelector("[data-sj-prev]"), "click", () => choose(Math.round(target ?? pos) - 1));
  scope.on(section.querySelector("[data-sj-next]"), "click", () => choose(Math.round(target ?? pos) + 1));

  scope.on(track, "click", (event: MouseEvent) => {
    const card = (event.target as Element).closest<HTMLButtonElement>(".sj-card");
    if (!card) return;
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    choose(cards.indexOf(card));
  });
  // Keyboard: the focused card comes to the centre, and the row waits while a card has keyboard focus.
  scope.on(track, "focusin", (event: FocusEvent) => {
    const card = event.target as HTMLElement;
    focusIn = card.matches(":focus-visible");
    if (focusIn) choose(cards.indexOf(card as HTMLButtonElement));
  });
  scope.on(track, "focusout", (event: FocusEvent) => {
    if (!track.contains(event.relatedTarget as Node | null)) {
      focusIn = false;
      wake();
    }
  });
  scope.on(rail, "pointermove", (event: PointerEvent) => {
    hover = event.pointerType === "mouse";
  });
  scope.on(rail, "pointerleave", () => {
    hover = false;
    wake();
  });

  // Dragging the row, or the globe.
  scope.on(section, "pointerdown", (event: PointerEvent) => {
    if (event.button !== 0) return;
    const onGlobe = event.target === canvas;
    if (!onGlobe && !(event.target as Element).closest(".sj-rail")) return;
    drag = { x: event.clientX, t: event.timeStamp, dx: 0, p: pos, globe: onGlobe, lon, moved: false };
    target = null;
    if (onGlobe) spin = 1;
  });
  scope.on(window, "pointermove", (event: PointerEvent) => {
    if (!drag) return;
    const dx = event.clientX - drag.x;
    drag.dx = dx;
    if (Math.abs(dx) > 6) drag.moved = true;
    if (!drag.moved) return;
    if (drag.globe) {
      lon = drag.lon - dx * 0.5;
      dirty = true;
    } else {
      // The pointer moves in screen pixels; the row in layout pixels (they differ under the zoom).
      const zoom = rail.getBoundingClientRect().width / rail.offsetWidth || 1;
      pos = drag.p - dx / (step * zoom);
      if (!loop) pos = Math.max(-0.4, Math.min(n - 0.6, pos));
    }
    wake();
  });
  const endDrag = (event: PointerEvent) => {
    if (!drag) return;
    suppressClick = drag.moved;
    // The click that ends a drag comes straight after this; one that never comes must not swallow the next.
    if (suppressClick) scope.timeout(() => (suppressClick = false), 0);
    if (!drag.globe && drag.moved) {
      // The nearest card, but a short swipe or a flick still moves at least one card its way.
      const from = Math.round(drag.p);
      const moved = pos - drag.p;
      const speed = Math.abs(drag.dx) / Math.max(1, event.timeStamp - drag.t);
      let j = Math.round(pos);
      if (j === from && (Math.abs(moved) > 0.12 || speed > 0.3)) j = from + Math.sign(moved);
      choose(j);
    }
    drag = null;
    wake();
  };
  scope.on(window, "pointerup", endDrag);
  scope.on(window, "pointercancel", endDrag);

  scope.on(document, "visibilitychange", wake);
  scope.on(window, "resize", () => {
    measure();
    sizeCanvas();
    place();
    dirty = true;
    wake();
  });

  /* ---- The dialog: one engagement's details, or the whole calendar ---- */
  let opener: HTMLElement | null = null;
  const openDialog = () => {
    opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-sj-close]")?.focus();
  };
  const details = (i: number, fromCalendar = false) => {
    const item = items[i];
    const body: Node[] = [];
    if (item.photo) {
      const img = el("img", "sj-d-pic");
      img.alt = "";
      img.src = item.photo;
      body.push(img);
    } else {
      body.push(el("div", "sj-d-pic sj-pic--none"));
    }
    body.push(el("small", "sj-d-when", `${item.dates} · ${item.city}`));
    const title = el("h2", undefined, item.name);
    title.id = "sj-dialog-title";
    body.push(title);
    if (item.session) body.push(el("p", "sj-d-session", item.session));
    if (item.format) body.push(el("p", "sj-d-format", item.format));
    const links = el("div", "sj-d-links");
    if (item.url) {
      const a = el("a", "dj-link");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.append("Event website ", el("span", "dj-visually-hidden", "(opens in a new tab) "));
      const arrow = el("span", undefined, "↗");
      arrow.setAttribute("aria-hidden", "true");
      a.append(arrow);
      links.append(a);
    }
    if (fromCalendar) {
      const back = el("button", "dj-link", "Back to the calendar");
      back.type = "button";
      back.addEventListener("click", () => calendar());
      links.append(back);
    }
    if (links.childElementCount) body.push(links);
    dialogBody.replaceChildren(...body);
    dialog.classList.remove("sj-dialog--list");
    openDialog();
  };
  const calendar = () => {
    const title = el("h2", undefined, "Speaking calendar");
    title.id = "sj-dialog-title";
    const list = el("ol", "sj-d-list");
    list.setAttribute("role", "list");
    items.forEach((item, i) => {
      const li = el("li");
      const button = el("button", "sj-d-row");
      button.type = "button";
      button.append(el("small", undefined, `${item.when}, ${item.year} · ${item.city}`), el("span", undefined, item.name));
      const arrow = el("span", "sj-d-arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      button.append(arrow);
      button.addEventListener("click", () => details(i, true));
      li.append(button);
      list.append(li);
    });
    dialogBody.replaceChildren(el("small", "sj-d-when", "Upcoming engagements"), title, list);
    dialog.classList.add("sj-dialog--list");
    openDialog();
  };
  scope.on(section.querySelector("[data-sj-details]"), "click", () => details(k));
  scope.on(section.querySelector("[data-sj-calendar]"), "click", calendar);
  scope.on(dialog.querySelector("[data-sj-close]"), "click", () => dialog.close());
  let pressedOutside = false;
  scope.on(dialog, "pointerdown", (event: PointerEvent) => {
    pressedOutside = event.target === dialog;
  });
  scope.on(dialog, "click", (event: MouseEvent) => {
    if (pressedOutside && event.target === dialog) dialog.close();
    pressedOutside = false;
  });
  scope.on(dialog, "close", () => {
    opener?.focus({ preventScroll: true });
    opener = null;
    wake();
  });
  scope.add(() => {
    if (dialog.open) dialog.close();
  });

  /* ---- Start ---- */
  measure();
  place();
  moveBead();
  select(0);
  spin = 1;
  lon = toLon;
  lat = toLat;
  ready = true;
}
