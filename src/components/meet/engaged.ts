/**
 * Two small tests the playing sequences use to tell when a visitor is on them.
 * A sequence that started by itself waits while a mouse is on it and stops when
 * the keyboard arrives; one the visitor started with a button is left alone.
 */

/** A mouse that really moved (not the page scrolling under a resting pointer, and not a touch). */
export function mouseMoved(event: PointerEvent): boolean {
  return event.pointerType !== "touch" && (event.movementX !== 0 || event.movementY !== 0);
}

/** Focus that arrived by keyboard. */
export function keyboardFocus(target: EventTarget | null): boolean {
  return target instanceof Element && target.matches(":focus-visible");
}
