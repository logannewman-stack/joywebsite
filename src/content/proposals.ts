/**
 * Logan's design proposals for Dr. Joy ("If this were your website, what
 * would you do differently?"). Each was her call. She approved all five on
 * December 7, 2026, and sent a mockup for the Home ones (the looping
 * "Published in" row, the slim row to the next page): all five are on. With
 * every `enabled` false the site is exactly her originally approved site.
 *
 *   enabled: true     the proposal is part of the site, for everyone (set it
 *                     once Dr. Joy says yes).
 *   ?proposals=on     on any page: previews every proposal in this browser
 *                     tab (sessionStorage "dj-proposals"), with a small tag
 *                     at the bottom left. ?proposals=off ends the preview.
 *
 * How it works: the head script below runs before the first paint (it rides
 * in the same <script> as the opening's, src/app/layout.tsx) and writes the
 * proposals that are on into <html data-proposals="continue arch ...">. The
 * enabled ones are also written there by the server, so they work without
 * JavaScript. Every proposal's styles and scripts check that one attribute:
 * CSS with html[data-proposals~="<id>"] (src/styles/proposals.css), scripts
 * with proposalOn("<id>"). Anything a proposal adds to a page is hidden
 * (display: none) until its id is there.
 */

export const proposals = {
  /** 1. Every page ends with the same quiet link to the next page (src/components/proposals/ContinueTo.tsx). */
  continue: {
    enabled: true,
    description: "Each page ends with a \"Next: <page>\" row: Home, Meet Dr. Joy, Speaking, Hands-On Education, Industry Collaborations, Insights, then on to Instrumental.",
  },
  /** 2. Under Home's opening, one line naming the publications Dr. Joy has written for (src/components/proposals/PublishedIn.tsx). */
  publications: {
    enabled: true,
    description: "A single line under Home's opening names the publications Dr. Joy has written for and leads to Insights.",
  },
  /** 3. One photography rule: every page opens in colour; black and white is kept for the record of the work and for logos. */
  colour: {
    enabled: true,
    description: "Every page opens in colour; black and white stays for documentary photographs of the work and for logos.",
  },
  /** 4. Meet Dr. Joy: the gold arch around the opening portrait draws itself in once, as the page opens. */
  arch: {
    enabled: true,
    description: "On Meet Dr. Joy, the gold arch around the opening portrait draws itself in as the page opens.",
  },
  /** 5. Hands-On Education: choosing a year on the timeline shows a photograph from that year beside it. */
  timeline: {
    enabled: true,
    description: "On Hands-On Education, choosing a year on the timeline shows a photograph from that year beside it.",
  },
} satisfies Record<string, { enabled: boolean; description: string }>;

export type ProposalId = keyof typeof proposals;

const ids = Object.keys(proposals) as ProposalId[];

/** The proposals that are part of the site for everyone, space-separated (empty when none). */
export const enabledProposals = ids.filter((id) => proposals[id].enabled).join(" ");

/** The sessionStorage key that holds a tab's preview. */
const PREVIEW_KEY = "dj-proposals";

/**
 * Before first paint: ?proposals=on / off starts or ends this tab's preview,
 * and while it runs every proposal is on (<html data-proposals="..."
 * data-proposals-preview>). Without a preview the attribute the server wrote
 * (the enabled proposals) stays as it is.
 */
export const PROPOSALS_HEAD_SCRIPT = `(function(d){var q=null,p=false;try{q=new URLSearchParams(location.search).get('proposals')}catch(e){}try{if(q==='on')sessionStorage.setItem('${PREVIEW_KEY}','on');else if(q==='off')sessionStorage.removeItem('${PREVIEW_KEY}');p=sessionStorage.getItem('${PREVIEW_KEY}')==='on'}catch(e){p=q==='on'}if(p){d.setAttribute('data-proposals','${ids.join(" ")}');d.setAttribute('data-proposals-preview','')}})(document.documentElement)`;

/** In a page script: is this proposal on (enabled, or previewed in this tab)? */
export function proposalOn(id: ProposalId): boolean {
  if (typeof document === "undefined") return proposals[id].enabled;
  return (document.documentElement.getAttribute("data-proposals") ?? "").split(" ").includes(id);
}
