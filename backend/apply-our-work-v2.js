/**
 * Applies version 2 of the Our Work instructions (2026-12-29), idempotently.
 * Replaces apply-programmes-2027.js.
 *
 * Default run: writes DRAFTS only, apart from deleting the never-published
 * "Community Empowerment" entry (approved by the user, 2026-12-29).
 *   - Creates Empowering Community Leaders and makes the three workshops its
 *     components, with fixed addresses and new names.
 *   - Renames the programme in participant credit lines and the news story.
 *     Quotes are never changed.
 *   - Sets card text, year, funding periods and featured programmes.
 *   - Empties the page text and exact dates of upcoming programmes, because
 *     Strapi's public API would show them. The text stays in backups/.
 *   - Puts the American Space page back to its published text and photo.
 *
 * --publish: run once, after the site code is live and the preview is approved.
 * Publishes the drafts above, partners first, and deletes the unused
 * "U.S. Embassy Suva". Wait until Strapi Cloud has deployed the renamed partner
 * in src/index.ts, or the next restart creates that entry again. Traditional Ecological Knowledge and its funder stay
 * as drafts until the user decides whether the funder must be named.
 *
 * Add --dry-run to either. For production:
 *   STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node apply-our-work-v2.js --dry-run
 */

const fs = require("fs");
const path = require("path");

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const TOKEN = process.env.STRAPI_API_TOKEN;
const DRY_RUN = process.argv.includes("--dry-run");
const PUBLISH = process.argv.includes("--publish");

const OLD_NAME = "Empowering Community Leadership";
const NEW_NAME = "Empowering Community Leaders";
const EMBASSY_DUPLICATE = "U.S. Embassy Suva";
const HELD_PROGRAMME = "traditional-ecological-knowledge";
const NEWS_STORY = "empowering-communities-workshops-reach-community-leaders";
const LEADERS_AREA = "Empowering Leaders & Communities";

const PARENT = {
  title: NEW_NAME,
  slug: "empowering-community-leaders",
  project_status: "completed",
  featured: true,
  dates: "June to July 2026",
  card_summary:
    "One programme with three components, each a two-day workshop in leadership, digital literacy and financial literacy for leaders from a different kind of organisation.",
};

// In display order. `slug` keeps each page's current address.
const COMPONENTS = [
  {
    slug: "empowering-community-leadership-civil-society-leaders",
    oldTitle: `${OLD_NAME}: Civil Society Leaders`,
    title: `${NEW_NAME}: Civil Society Organisations`,
    component_name: "Civil society organisations",
    dates: "18 and 19 June 2026",
  },
  {
    slug: "empowering-community-leadership-faith-leaders",
    oldTitle: `${OLD_NAME}: Faith Leaders`,
    title: `${NEW_NAME}: Faith-based Organisations`,
    component_name: "Faith-based organisations",
    dates: "2 and 3 July 2026",
  },
  {
    slug: "empowering-community-leadership-community-organisation-leaders",
    oldTitle: `${OLD_NAME}: Community Organisation Leaders`,
    title: `${NEW_NAME}: Community-based Organisations`,
    component_name: "Community-based organisations",
    dates: "July 2026",
  },
];

const RUNNING = [
  {
    slug: "community-voice-for-environmental-action",
    featured: true,
    card_summary:
      "Local shoreline champions share what is working on their own beaches, through podcasts and short films.",
    dates: "September 2026 to June 2027",
  },
  {
    slug: "digital-opportunity-and-cyber-risks",
    featured: true,
    card_summary:
      "Three short videos in te taetae ni Kiribati on staying safe online and using the opportunities the internet brings.",
    dates: "Finishing mid-January 2027",
  },
];

const UPCOMING = [
  {
    slug: "centering-womens-voices",
    card_summary:
      "I-Kiribati women of different generations talk about leadership, culture, care and a changing climate.",
  },
  {
    slug: HELD_PROGRAMME,
    card_summary:
      "Knowledge holders, climate practitioners and young hosts record what I-Kiribati know about living with the land and sea.",
  },
  {
    slug: "island-launchpad",
    card_summary:
      "A start-up programme taking young entrepreneurs from a first idea to a tested business plan, with one-to-one mentoring.",
  },
];

const AMERICAN_SPACE = {
  title: "American Space Program",
  slug: "american-space-program",
  featured: true,
  card_summary:
    "Sessions for students and young adults at the Kiribati National Library in Bairiki, with 24 planned for 2027.",
  funding_note: "Supported by the US Embassy since 2024, and now extended",
  funding_periods: ["2024–25", "2025–26", "2026–27"],
};

const PUBLISH_PARTNERS = [
  "JICA Alumni Association of Kiribati (JAAK)",
  "Caritas",
  "Kiribati National Library",
  "Ministry of Environment, Lands & Agricultural Development",
];

async function api(method, url, body) {
  const res = await fetch(`${STRAPI_URL}/api${url}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${method} ${url} ${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

/** Every write goes through here, so --dry-run cannot change anything. */
async function write(message, method, url, body) {
  console.log(`${DRY_RUN ? "[dry run] " : ""}${message}`);
  return DRY_RUN ? null : api(method, url, body);
}

const list = async (type, status, populate = "populate=*") =>
  (await api("GET", `/${type}?status=${status}&pagination[pageSize]=100&${populate}`)).data;

const PROGRAMME_POPULATE =
  ["image", "partners", "strategy", "pillars", "testimonials", "activities", "component_of", "funding_periods"]
    .map((key) => `populate[${key}]=true`)
    .join("&") + "&populate[partner_links][populate][partner]=true";

async function load() {
  const data = {};
  for (const status of ["draft", "published"]) {
    data[status] = {
      projects: await list("projects", status, PROGRAMME_POPULATE),
      partners: await list("partners", status),
      testimonials: await list("testimonials", status),
      news: await list("news-updates", status),
    };
  }
  data.partnersPage = (await api("GET", "/partners-page?status=draft&populate=*")).data;
  const dir = path.join(__dirname, "backups");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `our-work-v2-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
  console.log(`Backed up to ${file}`);
  return data;
}

/** Saves only the fields that differ, to the draft. */
async function updateDraft(type, entry, label, wanted) {
  const comparable = (value) => value?.documentId ?? value ?? null;
  const data = Object.fromEntries(
    Object.entries(wanted).filter(([key, value]) => comparable(entry[key]) !== value),
  );
  if (Object.keys(data).length === 0) return console.log(`"${label}" already up to date.`);
  await write(`Update draft "${label}": ${Object.keys(data).join(", ")}`, "PUT",
    `/${type}/${entry.documentId}?status=draft`, { data });
}

function findOne(entries, match, label) {
  const found = entries.filter(match);
  if (found.length !== 1) throw new Error(`Expected one "${label}", found ${found.length}`);
  return found[0];
}

const bySlug = (projects, slug) => findOne(projects, (p) => p.slug === slug, slug);
const rename = (text) => text?.replaceAll(OLD_NAME, NEW_NAME) ?? null;

async function applyLeadersProgramme({ draft }, areas) {
  const strategy = findOne(areas, (a) => a.title === LEADERS_AREA, LEADERS_AREA).documentId;
  let parent = draft.projects.find((p) => p.slug === PARENT.slug);
  if (parent) {
    await updateDraft("projects", parent, PARENT.title, { ...PARENT, strategy });
  } else {
    const funder = findOne(draft.partners, (p) => p.name === "New Zealand High Commission", "NZHC");
    const partner_links = [{ partner: funder.documentId, partner_role: "funder" }];
    const created = await write(`Create draft programme "${PARENT.title}"`, "POST",
      "/projects?status=draft", { data: { ...PARENT, strategy, partner_links } });
    parent = created?.data ?? { documentId: "dry-run" };
  }
  for (const { oldTitle, ...fields } of COMPONENTS) {
    const entry = findOne(draft.projects, (p) => p.slug === fields.slug || p.title === oldTitle, oldTitle);
    await updateDraft("projects", entry, fields.title, {
      ...fields,
      description: rename(entry.description),
      strategy,
      component_of: parent.documentId,
    });
  }
}

async function applyRename({ draft }) {
  for (const entry of draft.testimonials.filter((t) => t.role?.includes(OLD_NAME))) {
    await updateDraft("testimonials", entry, `credit line, ${entry.author}`, { role: rename(entry.role) });
  }
  const story = findOne(draft.news, (n) => n.slug === NEWS_STORY, NEWS_STORY);
  await updateDraft("news-updates", story, story.title, {
    summary: rename(story.summary),
    content: rename(story.content),
  });
}

async function applyCards({ draft, published }) {
  for (const fields of RUNNING) {
    const entry = bySlug(draft.projects, fields.slug);
    await updateDraft("projects", entry, entry.title, fields);
  }
  for (const fields of UPCOMING) {
    const entry = bySlug(draft.projects, fields.slug);
    // Only the first time, so page text the team adds later is kept.
    if (entry.year) {
      console.log(`"${entry.title}" already prepared, left alone.`);
      continue;
    }
    await updateDraft("projects", entry, entry.title, {
      ...fields, year: "2027", dates: null, description: null, objectives: null, next_steps: null,
    });
  }
  const { funding_periods, ...fields } = AMERICAN_SPACE;
  const entry = findOne(draft.projects, (p) => p.title === fields.title, fields.title);
  if (entry.funding_periods.length > 0) return console.log(`"${entry.title}" already updated.`);
  const live = findOne(published.projects, (p) => p.documentId === entry.documentId, fields.title);
  await write(`Update draft "${entry.title}": card fields, published text and photo restored`, "PUT",
    `/projects/${entry.documentId}?status=draft`, {
      data: {
        ...fields,
        funding_periods: funding_periods.map((label) => ({ label })),
        objectives: live.objectives,
        image: live.image?.id ?? null,
      },
    });
}

async function removeCommunityEmpowerment({ draft, published }) {
  const entry = draft.projects.find((p) => p.title === "Community Empowerment");
  if (!entry) return console.log('"Community Empowerment" already gone.');
  const isLive = published.projects.some((p) => p.documentId === entry.documentId);
  if (isLive || entry.image || !entry.description?.startsWith("Working with CSO")) {
    throw new Error('"Community Empowerment" is not the entry that was approved for deletion.');
  }
  await write('Delete never-published "Community Empowerment"', "DELETE", `/projects/${entry.documentId}`);
}

async function publishAll({ draft, published }) {
  // Saving without ?status=draft publishes the draft.
  const publish = (type, entry, label) =>
    write(`Publish "${label}"`, "PUT", `/${type}/${entry.documentId}`, { data: {} });

  for (const name of PUBLISH_PARTNERS) {
    await publish("partners", findOne(draft.partners, (p) => p.name === name, name), name);
  }
  const slugs = [PARENT, ...COMPONENTS, AMERICAN_SPACE, ...RUNNING, ...UPCOMING].map((p) => p.slug);
  for (const slug of slugs.filter((s) => s !== HELD_PROGRAMME)) {
    await publish("projects", bySlug(draft.projects, slug), slug);
  }
  const live = new Map(published.testimonials.map((t) => [t.documentId, t]));
  for (const entry of draft.testimonials) {
    const old = live.get(entry.documentId);
    if (old?.role?.includes(OLD_NAME)) await publish("testimonials", entry, `credit line, ${entry.author}`);
  }
  await publish("news-updates", findOne(draft.news, (n) => n.slug === NEWS_STORY, NEWS_STORY), NEWS_STORY);
  await write('Publish "Partners page"', "PUT", "/partners-page", { data: {} });

  const duplicate = draft.partners.find((p) => p.name === EMBASSY_DUPLICATE);
  if (!duplicate) return;
  const isUsed = [...draft.projects, ...published.projects].some((project) =>
    [...project.partners, ...project.partner_links.map((l) => l.partner)].some(
      (p) => p?.documentId === duplicate.documentId,
    ),
  );
  if (isUsed || duplicate.logo) throw new Error(`"${EMBASSY_DUPLICATE}" is in use or has a logo.`);
  await write(`Delete unused "${EMBASSY_DUPLICATE}"`, "DELETE", `/partners/${duplicate.documentId}`);
}

async function main() {
  if (!TOKEN) throw new Error("Set STRAPI_API_TOKEN");
  const content = await load();
  if (PUBLISH) {
    await publishAll(content);
  } else {
    const { data: areas } = await api("GET", "/pillars");
    await applyLeadersProgramme(content, areas);
    await applyRename(content);
    await applyCards(content);
    await removeCommunityEmpowerment(content);
  }
  console.log(`Done against ${STRAPI_URL}.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
