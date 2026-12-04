# Dr. Joy RDH: website

The six-page Dr. Joy RDH website, built from Dr. Joy's final approved designs (delivered December 3, 2026), plus Instrumental, her separate consulting brand, at `/instrumental` until it has its own domain.

Built with Next.js 16 (App Router), React 19 and plain CSS.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000.

## Pages

| Route | Page | Approved design |
| --- | --- | --- |
| `/` | Home | Home V9 (Signature Finale) |
| `/meet-dr-joy` | Meet Dr. Joy | V4.15 |
| `/speaking` | Speaking | Motion V3 |
| `/hands-on-education` | Hands-On Education | V36 Final |
| `/industry-collaborations` | Industry Collaborations | V22 |
| `/insights` | Insights | V7 |
| `/instrumental` | Instrumental (separate brand) | V6.2 |

Unknown addresses show a 404 in the site's frame. Addresses from the old WordPress site redirect to the closest new page (`next.config.ts`).

## How the site is put together

Dr. Joy's implementation guide sets the rule: the design of each page is approved, and the six pages must read as one website. So each page keeps its own layout, copy, photographs and animations, and all six share one system.

**Shared by the six Dr. Joy pages**

| What | Where |
| --- | --- |
| Design tokens: colour, type scale, gutters, spacing, motion | `src/styles/tokens.css` |
| Base rules and shared pieces (content column, labels, buttons, links) | `src/styles/base.css` |
| The one header (from Home V9) | `src/components/site/Header.tsx`, `src/styles/header.css` |
| The one footer, the Signature Finale (from Home V9) | `src/components/site/Footer.tsx`, `FooterFinale.tsx`, `Newsletter.tsx`, `src/styles/footer.css` |
| The frame around every page (skip link, header, page, footer) | `src/components/site/SiteShell.tsx`, `src/app/(site)/layout.tsx` |
| Site name, address, email, navigation, outbound links | `src/content/site.ts` |
| Page scripting helper (listeners, observers and timers that clean up) | `src/lib/behaviour.ts` |
| Logo artwork (as supplied in the approved design) | `src/assets/dr-joy-rdh-logo.png` |
| Marble background used on several pages | `public/media/shared/marble.jpg` |

Type is Inter on all six pages; the script appears only in the logo artwork. Heading sizes follow the guide's ranges through the tokens (H1 34 to 48px, H2 28 to 36px, H3 18 to 21px between phone and desktop). Gold is used only on white.

**Each page**

| Page | Route file | Sections | Styles | Media |
| --- | --- | --- | --- | --- |
| Home | `src/app/(site)/page.tsx` | `src/components/home/` | `src/styles/pages/home.css` | `public/media/home/` |
| Meet Dr. Joy | `src/app/(site)/meet-dr-joy/page.tsx` | `src/components/meet/` | `src/styles/pages/meet.css` | `public/media/meet/` |
| Speaking | `src/app/(site)/speaking/page.tsx` | `src/components/speaking/` | `src/styles/pages/speaking.css` | `public/media/speaking/` |
| Hands-On Education | `src/app/(site)/hands-on-education/page.tsx` | `src/components/education/` | `src/styles/pages/education.css` | `public/media/education/` |
| Industry Collaborations | `src/app/(site)/industry-collaborations/page.tsx` | `src/components/industry/` | `src/styles/pages/industry.css` | `public/media/industry/` |
| Insights | `src/app/(site)/insights/page.tsx` | `src/components/insights/` | `src/styles/pages/insights.css` | `public/media/insights/` |

Every page's styles sit under its own class (`.pg-home`, `.pg-speaking`, and so on), so one page can never restyle another. Each page's interactions live in one behaviour component in its folder.

Entrance animations only hide content when scripts are running (`html.js`), so every page is readable without JavaScript, and everything is visible and still when a visitor asks for reduced motion.

**Instrumental**

Instrumental is a separate brand with its own header, footer, palette and type. It does not use the shared system above.

| What | Where |
| --- | --- |
| Route and frame | `src/app/instrumental/layout.tsx`, `page.tsx` |
| Sections, header, footer, calculator | `src/components/instrumental/` |
| Styles (under `.ins`) | `src/styles/instrumental.css` |
| Media and the three PDF briefs | `public/media/instrumental/` |

The site's Consulting links point to `links.instrumental` in `src/content/site.ts`. It is `/instrumental` today; change that one value when Instrumental's own address is confirmed.

## Copy

All wording comes from Dr. Joy's approved designs. Do not change copy, photographs, section order or add sections without her approval.

## Review mode

`site.review` in `src/content/site.ts` is `true` while the site is in review: every page asks search engines not to index it. Set it to `false` at launch.

## Not connected yet

Nothing on the site sends data to a server.

- **Newsletter**: the email service (GoHighLevel) and sending schedule are not confirmed. The footer form does not subscribe anyone and says so, offering an email to Dr. Joy's address instead. The Insights signup is shown switched off, with the design's note that it opens when the email platform is ready.
- **Inquiries**: the designs use email links (`mailto:`). Replace them with forms when the lead flow is agreed.

## Before launch

From Dr. Joy's guide, still to supply or confirm:

- Instrumental's final address
- GoHighLevel newsletter and inquiry flow
- Speaker reel video and meeting-planner resources
- Permission for company logos and testimonials
- Links for publications and podcast episodes that have none yet
- Hosting for the nine testimonial videos (the site uses the web-ready copies from the design)

Elements in the designs that still carry a note to Dr. Joy are marked in the code with `data-review-note`; search for it to list them.

Then: set `site.review` to `false`, check `site.url`, and remove the `noindex` rule for `/pdfs` in `next.config.ts` once the final course PDFs are in.

## Deploy

The project deploys on Vercel from this repository. `npm run build` runs the production build locally.
