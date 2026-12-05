/**
 * The small tag at the bottom left while a browser tab previews the design proposals
 * (?proposals=on, src/content/proposals.ts), so a preview is never mistaken for the live site.
 * Its link reloads the same page with ?proposals=off, which ends the preview. Hidden
 * (display: none) unless <html data-proposals-preview> is set.
 */
export function PreviewTag() {
  return (
    <aside className="pz-tag" aria-label="Proposals preview">
      <span>Previewing proposals</span>
      <span aria-hidden="true">·</span>
      <a href="?proposals=off">Turn off</a>
    </aside>
  );
}
