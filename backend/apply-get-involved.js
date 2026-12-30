/**
 * Ran against production 2026-12-30. Running it again would undo later edits to
 * these texts in the Strapi admin.
 *
 * Puts the approved Get involved copy (get-involved-copy.json)
 * into Strapi: Homepage, Global, About (basic-page) and Partners page.
 *
 * Without a flag it only lists what would change. About has no drafts, so every
 * write here is LIVE at once: use --publish only after the preview is approved
 * and /get-involved is on the live site (the script checks). Saves the current
 * entries to backups/ first, and stops if text it must keep was edited since.
 *
 *   STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com node apply-get-involved.js
 *   STRAPI_URL=... STRAPI_API_TOKEN=xxx node apply-get-involved.js --publish
 */

const fs = require("fs");
const path = require("path");
const copy = require("./get-involved-copy.json");

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const TOKEN = process.env.STRAPI_API_TOKEN;
const PUBLISH = process.argv.includes("--publish");
const NEW_PAGE = "https://empower.org.ki/get-involved";

// Complete blocks, so nothing is dropped when the zone is written back.
const HOMEPAGE_POPULATE = [
  "hero][populate]=*",
  "challenge-cycle][populate]=*",
  "what-we-do][populate][items][populate]=*",
  "programmes][populate]=*",
  "close][populate]=*",
  "impact][populate]=*",
  "partner-marquee][populate]=*",
  "news][populate]=*",
  "testimonials][populate][testimonials]=true",
]
  .map((key) => `populate[blocks][on][blocks.${key}`)
  .join("&");

async function api(method, url, data) {
  const res = await fetch(`${STRAPI_URL}/api${url}`, {
    method,
    headers: {
      ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }),
      ...(data && { "Content-Type": "application/json" }),
    },
    body: data && JSON.stringify({ data }),
  });
  if (!res.ok) throw new Error(`${method} ${url} ${res.status}: ${await res.text()}`);
  return (await res.json()).data;
}

// Drops Strapi bookkeeping; media become ids and relations documentIds.
function clean(value) {
  if (Array.isArray(value)) return value.map(clean);
  if (!value || typeof value !== "object") return value;
  if (typeof value.url === "string" && "mime" in value) return value.id;
  if (value.documentId) return { documentId: value.documentId };
  return Object.fromEntries(
    Object.entries(value).filter(([key]) => key !== "id").map(([key, v]) => [key, clean(v)]),
  );
}

// `__component` must be the first key of each block on PUT.
function newBlocks(homepage) {
  for (const name of Object.keys(copy.homepage.blocks)) {
    if (!homepage.blocks.some((b) => b.__component === name)) throw new Error(`Homepage has no ${name}`);
  }
  return homepage.blocks.map(({ __component, ...block }) => ({
    __component,
    ...clean(block),
    ...copy.homepage.blocks[__component],
  }));
}

function logChanges(label, before, after) {
  for (const [key, value] of Object.entries(after)) {
    const old = JSON.stringify(clean(before[key]));
    if (old === JSON.stringify(value)) continue;
    console.log(`\n${label}.${key}\n  - ${old}\n  + ${JSON.stringify(value)}`);
  }
}

function assertKept(label, current, next) {
  if (current !== next) throw new Error(`${label} was edited in Strapi. Update get-involved-copy.json first.`);
}

async function main() {
  const homepage = await api("GET", `/homepage?${HOMEPAGE_POPULATE}`);
  const global = await api("GET", "/global?populate=*");
  const about = await api("GET", "/basic-page");
  const partners = await api("GET", "/partners-page?populate=*");

  const fromVision = (md) => md.slice(md.indexOf("## Our vision"));
  const firstParagraph = (md) => md.split("\n\n")[0];
  assertKept("About, from Our vision on,", fromVision(about.content), fromVision(copy.basicPage.content));
  assertKept("Partners page, first paragraph,", firstParagraph(partners.intro), firstParagraph(copy.partnersPage.intro));

  const { blocks: _, ...homepageFields } = copy.homepage;
  const blocks = newBlocks(homepage);
  logChanges("homepage", homepage, homepageFields);
  homepage.blocks.forEach((b, i) => logChanges(b.__component, b, blocks[i]));
  logChanges("global", global, copy.global);
  logChanges("about", about, copy.basicPage);
  logChanges("partners-page", partners, copy.partnersPage);

  if (!PUBLISH) return console.log("\nNothing written. Add --publish to write this to the live site.");
  if (!TOKEN) throw new Error("Set STRAPI_API_TOKEN");
  const page = await fetch(NEW_PAGE);
  if (!page.ok) throw new Error(`${NEW_PAGE} returned ${page.status}. Deploy the site code first.`);

  const file = path.join(__dirname, "backups", `get-involved-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ homepage, global, about, partners }, null, 2));
  console.log(`\nBacked up to ${file}`);

  await api("PUT", "/homepage", { ...homepageFields, blocks });
  await api("PUT", "/global", copy.global);
  await api("PUT", "/basic-page", copy.basicPage);
  await api("PUT", "/partners-page", copy.partnersPage);
  console.log("Published.");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
