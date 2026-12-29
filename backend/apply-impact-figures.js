/**
 * Puts the "Our impact" figures into the homepage's impact block: the four
 * metrics (the first is the large lime card; /partner-with-us shows all four)
 * and the rows in the core areas card. Every other block is written back unchanged.
 *
 * It OVERWRITES the title and figures, so run it once; later changes are made
 * in the Strapi admin. Needs the coreTitle/coreMetrics fields deployed.
 *
 *   node apply-impact-figures.js --dry-run
 *   STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node apply-impact-figures.js
 */

const fs = require("fs");
const path = require("path");

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";

function readEnvToken() {
  if (process.env.STRAPI_API_TOKEN) return process.env.STRAPI_API_TOKEN;
  const envPath = path.join(__dirname, ".env");
  let raw = "";
  try {
    raw = fs.readFileSync(envPath, "utf8");
  } catch {
    throw new Error(`Cannot read ${envPath}`);
  }
  for (const line of raw.split("\n")) {
    const m = line.match(/^\s*STRAPI_API_TOKEN\s*=\s*(.*)\s*$/);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  return null;
}

const IMPACT = {
  title: "Our impact",
  metrics: [
    { number: "2,000+", label: "People trained, counted at each session" },
    { number: "20+", label: "Local communities we have worked with" },
    { number: "10+", label: "Partners delivering alongside us" },
    { number: "7", label: "Programmes delivered or under way" },
  ],
  coreTitle: "Trained in our core areas",
  coreMetrics: [
    { number: "900+", label: "Digital literacy" },
    { number: "350+", label: "Leadership" },
    { number: "250+", label: "Financial literacy" },
  ],
};

// Same per-component populate the frontend uses, so nested components and
// media come back complete and nothing is dropped on the rebuild.
const POPULATE = [
  "populate[blocks][on][blocks.hero][populate]=*",
  "populate[blocks][on][blocks.challenge-cycle][populate]=*",
  "populate[blocks][on][blocks.what-we-do][populate][items][populate]=*",
  "populate[blocks][on][blocks.programmes][populate]=*",
  "populate[blocks][on][blocks.close][populate]=*",
  "populate[blocks][on][blocks.challenges][populate]=*",
  "populate[blocks][on][blocks.threats][populate]=*",
  "populate[blocks][on][blocks.impact][populate]=*",
  "populate[blocks][on][blocks.partner-marquee][populate]=*",
  "populate[blocks][on][blocks.news][populate]=*",
  "populate[blocks][on][blocks.pillars][populate][pillars][populate]=*",
  "populate[blocks][on][blocks.testimonials][populate][testimonials][populate]=*",
  "populate[blocks][on][blocks.future][populate]=*",
  "populate[blocks][on][blocks.partners][populate][logos][populate]=*",
  "populate[blocks][on][blocks.partners][populate][categories]=true",
].join("&");

const STRIP = new Set(["id", "documentId", "createdAt", "updatedAt", "publishedAt", "locale"]);
const isMedia = (v) => v && typeof v === "object" && typeof v.url === "string" && "mime" in v;

// Strips Strapi bookkeeping and reduces media to ids so the block can be PUT
// back verbatim. Relations (pillars/testimonials) are reduced to documentIds.
function clean(value) {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === "object") {
    if (isMedia(value)) return value.id;
    if (value.documentId && !("__component" in value) && Object.keys(value).length > 6) {
      // a populated relation entry
      return { documentId: value.documentId };
    }
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (STRIP.has(k)) continue;
      out[k] = clean(v);
    }
    return out;
  }
  return value;
}

// `__component` must be the first key of each dynamic-zone entry on PUT.
function rebuild(block) {
  const { __component, ...rest } = block;
  return { __component, ...clean(rest) };
}

async function main() {
  const token = readEnvToken();
  if (!token) throw new Error("No STRAPI_API_TOKEN available");
  const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

  const res = await fetch(`${STRAPI_URL}/api/homepage?${POPULATE}`, { headers });
  if (!res.ok) throw new Error(`GET homepage ${res.status}: ${await res.text()}`);
  const { data: home } = await res.json();
  const blocks = (home?.blocks ?? []).map(rebuild);
  const impact = blocks.find((b) => b.__component === "blocks.impact");
  if (!impact) throw new Error("No blocks.impact entry on the homepage");
  if (!("coreTitle" in impact)) {
    throw new Error(`The coreTitle field is not deployed at ${STRAPI_URL} yet. Re-run after the deploy.`);
  }

  console.log(`Current figures: ${(impact.metrics ?? []).map((m) => m.number).join(", ")}`);
  Object.assign(impact, IMPACT);
  if (process.argv.includes("--dry-run")) {
    console.log(`Dry run: would write ${blocks.length} blocks to ${STRAPI_URL}. New impact block:`);
    console.log(JSON.stringify(impact, null, 2));
    return;
  }

  const put = await fetch(`${STRAPI_URL}/api/homepage`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ data: { blocks } }),
  });
  if (!put.ok) throw new Error(`PUT homepage ${put.status}: ${await put.text()}`);
  console.log("Impact figures updated.");
}

main().catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
