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
| The frame around every page (skip link, header, page, footer, inquiry panel) | `src/components/site/SiteShell.tsx`, `src/app/(site)/layout.tsx` |
| The opening: the signature written on a black curtain that lifts into the page (as on the live site) | `src/components/chrome/`, `src/styles/curtain.css`, the head script in `src/app/layout.tsx` |
| Inquiry panel, forms and the newsletter signup | `src/components/inquiry/`, `src/styles/inquiry.css` |
| Form endpoint (forwards to GoHighLevel) and the form types and tags | `src/app/api/inquiry/route.ts`, `src/content/integrations.ts` |
| Site name, address, email, navigation, outbound links | `src/content/site.ts` |
| Page scripting helper (listeners, observers and timers that clean up; waits for the opening) | `src/lib/behaviour.ts` |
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

**The opening.** Every full page load (first visit or reload, not Back/Forward, not moving between pages) opens on the signature: written stroke by stroke on black, a line drawn under it, then the curtain lifts and the header settles (about three seconds; any click, tap, key or scroll skips it). It is the live site's opening, unchanged. It sits over the page, so the page lays out and loads underneath; each page's entrances wait for the lift (`useBehaviour` starts as it lifts; CSS animations in `#content` are held). No curtain with reduced motion or without JavaScript. For tooling, `sessionStorage["dj-intro-off"] = "1"` switches it off.

**Large monitors.** At 1440 the content column is 1,290px wide, as in Home V9. From 1500px the column keeps growing, and from 1760px the whole page scales up in steps (`zoom` 1.1 at 1760 to 2 at 3200, `src/styles/base.css`), so a 1920 or 2560 screen is filled the way a laptop is. Viewport units do not shrink with zoom: write a full-screen height as `var(--screen)` (or `var(--screen-d)`), not `100svh`.

**Inquiries from a page.** `import { InquiryButton } from "@/components/inquiry"`, then `<InquiryButton topic="speaking">Submit a Speaking Inquiry <span aria-hidden="true">↗</span></InquiryButton>`. Topics: `speaking`, `p3_conference`, `p3_interest`, `partnership`, `clinical_launch`, `consulting` (leaves for Instrumental), `general` or none (the topic picker). `variant`: `dark` (default), `light`, `on-dark`, `on-dark-outline`, `link`, or `plain` with the page's own `className`. `program` preselects a Speaking program; `href` makes it a link (a mailto) that opens the panel once scripts run.

**Instrumental**

Instrumental (practice and DSO consulting) is a separate brand and its own website. Until it is live, `/instrumental` here is a short holding page (`src/app/(site)/instrumental/page.tsx`). The site's Consulting links point to `links.instrumental` in `src/content/site.ts`; change that one value when Instrumental's address is confirmed.

## Copy

All wording comes from Dr. Joy's approved designs. Do not change copy, photographs, section order or add sections without her approval.

## Review mode

`site.review` in `src/content/site.ts` is `true` while the site is in review: every page asks search engines not to index it. Set it to `false` at launch.

## Forms (GoHighLevel)

Every form posts to `/api/inquiry`, which sends the entry to GoHighLevel with a tag per form type (`src/content/integrations.ts`), in one of two ways:

- **Straight into the account (recommended):** `GHL_API_TOKEN` and `GHL_LOCATION_ID`. Every form, the newsletter included, creates or updates the contact (name, email, phone, company), adds the form's tag, and adds a note to the contact with everything the person entered: the course, P3 experience or collaboration chosen, their message, the page and the time. No workflow to build, and no premium workflow steps. Code: `src/lib/ghl.ts`.
- **Or an inbound webhook**, used only when the two above aren't set:
  - `GHL_WEBHOOK_URL`: the webhook for every inquiry (speaking, P3 for a conference, the P3 interest list, partnership, clinical launch, general);
  - `GHL_WEBHOOK_URL_<TYPE>` (optional): a separate webhook for one type, e.g. `GHL_WEBHOOK_URL_SPEAKING`;
  - `GHL_WEBHOOK_URL_NEWSLETTER`: the From Dr. Joy signup. It never uses the shared webhook.

Until GoHighLevel is connected, a form says plainly that it isn't connected and nothing was sent, and offers info@DrJoyRDH.com (prefilled with what was typed). Nothing claims success unless GoHighLevel accepted the entry; if it refuses one, the Vercel log says which step and why. The P3 interest list's opt-in wording is a draft to review before launch (`optIns` in `integrations.ts`); when a box is ticked the contact also gets `p3-sponsor-opt-in` or `p3-sms-opt-in`, and the note keeps the exact wording agreed to.

### Connecting GoHighLevel (once, in Dr. Joy's account, about five minutes)

1. In Dr. Joy's sub-account (not the agency view): **Settings → Private Integrations → Create New Integration.** Name it "drjoyrdh.com website forms". (If Private Integrations isn't in Settings, it may need turning on under Labs.)
2. Scopes: tick **contacts.write** and **notes.write**, then create it and **copy the token**. GoHighLevel shows it only once.
3. Copy the sub-account's **Location ID**: it is the code after `/location/` in the address bar while you are in the sub-account (Settings → Business Profile shows it too).
4. **Vercel → joywebsite → Settings → Environment Variables**, for Production and Preview: `GHL_API_TOKEN` = the token (mark it Sensitive), `GHL_LOCATION_ID` = the Location ID. Then redeploy the production deployment.
5. Send a test from each form (list below). Each should arrive under **Contacts** with its tag, and the details in the contact's **Notes**. Contacts are matched by email (or as the account's **Business Profile → Contact Deduplication Preferences** say), so someone who fills in two forms stays one contact with both tags.
6. Dr. Joy's team builds their automations on the tags (Automation → Workflows, trigger **Contact Tag**).

GoHighLevel recommends rotating the token every 90 days (Settings → Private Integrations → Rotate; the old one keeps working for 7 days while you update `GHL_API_TOKEN`).

### Or: connecting through a webhook workflow

1. **Automation → Workflows → Create Workflow → Start from scratch.** Name it "Website forms".
2. **Add Trigger → Inbound Webhook.** Copy the webhook address it shows and save the trigger.
3. **Vercel → joywebsite → Settings → Environment Variables:** add `GHL_WEBHOOK_URL` with that address (Production and Preview), then redeploy the production deployment.
4. **Send one test entry** from any form on the site. Back in the trigger, choose that request as the mapping reference.
5. **Add Action → Create/Update Contact,** mapping First name `{{inboundWebhookRequest.first_name}}`, Last name `{{inboundWebhookRequest.last_name}}`, Email `{{inboundWebhookRequest.email}}`, Phone `{{inboundWebhookRequest.phone}}`, Company `{{inboundWebhookRequest.organization}}` (Industry Collaborations sends `company`).
6. **Add Action → Add Contact Tag:** `{{inboundWebhookRequest.tag}}`. Then add a note, task or notification with `{{inboundWebhookRequest.message}}` and the fields below, and publish the workflow.
7. **The newsletter** gets its own workflow and webhook the same way, in `GHL_WEBHOOK_URL_NEWSLETTER`.
8. Send a test from each form (list below) and check each contact arrives with its tag.

Inbound webhook triggers can count as premium workflow steps on some GoHighLevel plans (billed per run); check the account's billing settings.

| Form (where) | `inquiry_type` / `tag` | What the visitor chose, and other fields |
| --- | --- | --- |
| Check Availability (Speaking) | `speaking` / `speaking` | `format` (Keynote, Clinical course…), `event_dates`, `organization`, `message` |
| Inquire on a course, Start a Conversation → speaking | `speaking` / `speaking` | `program` (the course), `format`, `event_name`, `event_dates`, `event_location`, `audience`, `phone`, `message` |
| Get the speaker packet (Speaking) | `speaker_packet` / `speaker-packet-request` | `organization` |
| Hands-On Education interest | `p3_handson` / `hands-on-education-interest` | `experience` (the P3 experience), `message` |
| P3 for a conference (Start a Conversation) | `p3_conference` / `p3-conference-inquiry` | `format`, `event_name`, `event_dates`, `event_location`, `audience`, `message` |
| P3 interest list (Start a Conversation) | `p3_interest` / `p3-interest-list` | `sponsor_opt_in`, `sms_opt_in`, with the consent wording, version and time when ticked |
| Industry Collaborations | `industry_collaboration` / `industry-collaboration` | `interest` (the way of working together), `company`, `product`, `audience`, `challenge`, `timeline` |
| Partnership, clinical launch, something else (Start a Conversation) | `partnership`, `clinical_launch`, `general` | `organization`, `message` |
| Newsletter (footer, Insights) | `newsletter` / `newsletter-from-dr-joy` | `email` only; with a webhook, its own |

Every entry also has `first_name`, `last_name`, `email`, `source_page` and `submitted_at` (with a webhook, also `tags`, the tag as a list).

## Before launch

From Dr. Joy's guide, still to supply or confirm:

- Instrumental's final address
- GoHighLevel: `GHL_API_TOKEN` and `GHL_LOCATION_ID` (or the webhooks), then a test entry from each form
- Speaker reel video and meeting-planner resources
- Permission for company logos and testimonials
- Links for publications and podcast episodes that have none yet
- Hosting for the nine testimonial videos (the site uses the web-ready copies from the design)

Elements in the designs that still carry a note to Dr. Joy are marked in the code with `data-review-note`; search for it to list them.

Then: set `site.review` to `false`, check `site.url`, and remove the `noindex` rule for `/pdfs` in `next.config.ts` once the final course PDFs are in.

## Deploy

The project deploys on Vercel from this repository. `npm run build` runs the production build locally.
