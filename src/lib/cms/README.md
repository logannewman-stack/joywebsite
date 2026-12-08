# Blog posts and speaking events (Sanity)

Dr. Joy writes her blog posts ("Perspectives" on Insights) and adds her upcoming speaking events herself, in the Sanity Studio built into the site at **drjoyrdh.com/studio**. No developer or redeploy is needed: a new or changed post or event shows on the site within about ten minutes (at once with the optional webhook below).

Until a Sanity project is connected (no `NEXT_PUBLIC_SANITY_PROJECT_ID`), the site runs on its built-in content: the three launch posts in `src/content/posts/` and `localEvents` in `src/lib/cms/events.ts`. `/studio` then says it isn't connected yet. If Sanity is ever unreachable, the site falls back to the same built-in content rather than failing.

## What is where

| What | Where |
| --- | --- |
| Settings from environment variables | `env.ts` |
| Read client, cache tags, cache lifetime | `client.ts` |
| Posts: `getPosts()`, `getLatestPosts()`, `getPost()` | `posts.ts` |
| Events: `getUpcomingEvents()` (past events drop off by date) | `events.ts` |
| The four blog categories | `categories.ts` |
| Studio fields (with the help text Joy sees) | `schemas/post.ts`, `schemas/event.ts` |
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
6. **Optional: instant updates.** In **API → Webhooks → Create**: URL `https://www.drjoyrdh.com/api/revalidate`, dataset `production`, trigger on create, update and delete, filter `_type in ["post", "event"]`, projection `{_type}`, HTTP method POST, and a **secret** of your choice. Put the same secret in Vercel as `SANITY_REVALIDATE_SECRET`. Without it, changes appear within about ten minutes.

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

## For Dr. Joy: how to add a speaking event

1. In the Studio, choose **Speaking events**, then **+ Create**.
2. Fill in **Event name**, **Date** (the day you speak, or the first day), **Last day** only for multi-day events, **City** (e.g. "Las Vegas, NV"), and the event's **web page** if it has one.
3. Press **Publish**. It shows in "Next up for Dr. Joy" on the Speaking page, soonest first.

Events leave the site by themselves after their last day, so old ones never need deleting.
