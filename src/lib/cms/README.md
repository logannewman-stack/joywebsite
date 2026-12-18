# Blog posts (Sanity) and speaking engagements (Google Sheet)

Dr. Joy writes her blog posts ("Perspectives" on Insights) in the Sanity Studio built into the site at **drjoyrdh.com/studio**, and keeps her upcoming speaking engagements in a Google Sheet, **Dr. Joy Speaking Calendar**. No developer or redeploy is needed for either: a new or changed post or engagement shows on the site within about ten minutes (posts at once with the optional webhook below).

Until a Sanity project is connected (no `NEXT_PUBLIC_SANITY_PROJECT_ID`), the site runs on its built-in posts in `src/content/posts/`, and `/studio` says it isn't connected yet. If Sanity is ever unreachable, the site falls back to the same built-in posts rather than failing. If the sheet can't be read (not shared, or Google is down), the calendar section simply isn't shown.

## What is where

| What | Where |
| --- | --- |
| Settings from environment variables | `env.ts` |
| Read client, cache tags, cache lifetime | `client.ts` |
| Posts: `getPosts()`, `getLatestPosts()`, `getPost()` | `posts.ts` |
| Engagements: `getUpcomingEvents()` reads the sheet (past ones drop off by date) | `events.ts` |
| City names to map positions, and the four city photos | `places.ts` |
| The Speaking page section ("Next up for Dr. Joy") and its globe | `src/components/speaking/Journey.tsx`, `behaviour/journey.ts`, `behaviour/globe-land.ts` |
| The four blog categories | `categories.ts` |
| Studio fields (with the help text Joy sees) | `schemas/post.ts` |
| Studio configuration | `sanity.config.ts`, served by `src/app/studio/[[...tool]]/page.tsx` |
| Instant-update webhook | `src/app/api/revalidate/route.ts` |
| Launch posts (same shape as Sanity) and the loader | `src/content/posts/*.json`, `scripts/cms-seed.mjs` |

## Setup (Logan, once)

1. **Create the project.** Sign in at [sanity.io/manage](https://www.sanity.io/manage) (the free plan is enough) and create a project, e.g. "Dr. Joy RDH", with a **public** dataset named `production`. Note the **Project ID**.
2. **Allow the site to open the Studio.** In the project: **API → CORS origins → Add**, with **Allow credentials** ticked, for each address the Studio is used from:
   - `https://www.drjoyrdh.com` (and the Vercel address while in review, e.g. `https://joywebsite-nine.vercel.app`)
   - `http://localhost:3000` for local work
3. **Set the environment variables in Vercel** (Production and Preview), then redeploy once:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = the Project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
4. **Load the three launch posts.** On your own machine, in **API → Tokens**, create a token with **Editor** rights, then:
   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=<id> SANITY_API_WRITE_TOKEN=<token> npm run cms:seed
   ```
   It writes the posts with fixed ids, so running it again only refreshes those three. Delete the token afterwards; it never goes into Vercel. (`npm run cms:seed -- --dry-run` shows what it would load.)
5. **Invite Dr. Joy.** **Members → Invite**, her email, role **Editor**. She signs in at drjoyrdh.com/studio with that email (Google or email login).
6. **Optional: instant updates.** In **API → Webhooks → Create**: URL `https://www.drjoyrdh.com/api/revalidate`, dataset `production`, trigger on create, update and delete, filter `_type == "post"`, projection `{_type}`, HTTP method POST, and a **secret** of your choice. Put the same secret in Vercel as `SANITY_REVALIDATE_SECRET`. Without it, changes appear within about ten minutes.

`SANITY_API_READ_TOKEN` is only needed if the dataset is ever made private.

## For Dr. Joy: how to add a post

1. Go to **drjoyrdh.com/studio** and sign in.
2. Choose **Blog posts**, then the pencil (**+ Create**) at the top.
3. Fill in the boxes; the small grey text under each one says what it is for:
   - **Title**, and **Web address**: press **Generate** to make the address from the title.
   - **Subtitle**: the line under the title on the post.
   - **Text on the card**: one or two sentences for the card on the Insights page.
   - **Categories**: tick one or more of Clinical Care, Education, The Profession, Mindset.
   - **Post text**: write or paste the post. For a section heading, put the cursor in the line and choose **Section heading** from the style menu (it says "Paragraph"). To add a link, select the words and press the link button.
   - **Sources**: press **Add item** for each source. Paste the citation in **Citation** and its web address, if it has one, in **Web address**. They show in small type at the bottom of the post, with working links.
   - **Sort date** fills itself in. It is never shown; the newest post comes first, and the Insights page shows the three newest.
4. Press **Publish** (bottom right). The post appears on the site within about ten minutes, with its own page at drjoyrdh.com/insights/your-web-address.

To change a post, open it, edit, and press **Publish** again. To take one down, use the menu next to Publish and choose **Unpublish**. Please don't change a post's web address once it is published, or links to it will break.

## The speaking calendar sheet (Logan, once)

The sheet is **Dr. Joy Speaking Calendar** (id `19n1NOstA0XIzeski0g2eh3SV5e8SQMbiG59VbP7His4`, set in `events.ts`; `SPEAKING_CALENDAR_SHEET_ID` in Vercel overrides it). The site reads its first tab as CSV, so:

1. **Share → General access → Anyone with the link → Viewer.** Without this Google answers with a sign-in page and the calendar stays hidden (the server log says so).
2. **Share → add Dr. Joy as Editor.**

Nothing else is needed. The first tab's header names are matched loosely, so columns can be moved or renamed a little (e.g. "Event" or "Event name").

## For Dr. Joy: how to add a speaking engagement

Open the **Dr. Joy Speaking Calendar** sheet and add one row per engagement, in any order (the site sorts them by date). The **How to use** tab says the same:

- **Date**: the day you speak, or the first day (e.g. Feb 26, 2027).
- **Last day**: only for engagements over several days.
- **City**: city and state or province, e.g. "Chicago, IL" or "Vancouver, BC". The globe finds most conference cities by name. For anywhere it doesn't know, put the map position in **Map location** (e.g. `41.88, -87.63`, from Google Maps: right-click the place and click the numbers).
- **Event**: e.g. "Chicago Midwinter Meeting".
- **Format** (choose from the list) and **Session title**: optional, shown under the event.
- **Event link**: the event's web page, optional (opens from "View event details").
- **Photo link**: optional. A Google Drive photo works: Share → Anyone with the link → Copy link, and paste it here. Chicago, Vancouver, St. Paul and Seattle already have photos.

Changes show in "Next up for Dr. Joy" on the Speaking page within about ten minutes. Engagements leave the site by themselves after their last day, so old rows never need deleting. With no upcoming rows, the section is not shown.
