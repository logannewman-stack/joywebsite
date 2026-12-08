#!/usr/bin/env node
/**
 * Loads the three launch blog posts (src/content/posts/*.json) into Sanity.
 * Run once, after the Sanity project exists (src/lib/cms/README.md):
 *
 *   SANITY_API_WRITE_TOKEN=... npm run cms:seed
 *
 * It reads NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET from
 * the environment or from .env.local. Each post keeps a fixed id
 * (post-<slug>), so running it again updates those three posts instead of
 * making copies; posts Dr. Joy wrote in the Studio are never touched. Add
 * --dry-run to see what it would do without writing anything.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@sanity/client";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dryRun = process.argv.includes("--dry-run");

// Pick up .env.local (Next's file) when the variables are not already set.
const envFile = join(root, ".env.local");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

const postsDir = join(root, "src/content/posts");
const posts = readdirSync(postsDir)
  .filter((file) => file.endsWith(".json"))
  .map((file) => JSON.parse(readFileSync(join(postsDir, file), "utf8")));

if (dryRun) {
  for (const post of posts) console.log(`would write ${post._id}: ${post.title}`);
  process.exit(0);
}

if (!projectId || !token) {
  console.error(
    "Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN (an Editor token from sanity.io/manage, API, Tokens) first.\n" +
      "See src/lib/cms/README.md.",
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2026-11-01", useCdn: false });

const transaction = posts.reduce((tx, post) => tx.createOrReplace(post), client.transaction());
await transaction.commit({ visibility: "sync" });
for (const post of posts) console.log(`loaded ${post._id}: ${post.title}`);
console.log(`Done: ${posts.length} posts in ${projectId}/${dataset}.`);
