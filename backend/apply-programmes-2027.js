/**
 * SUPERSEDED by apply-our-work-v2.js and disabled: running it again would undo
 * version 2 of the Our Work instructions.
 *
 * Adds the 2027 programmes to Our Work as DRAFTS, idempotently. Nothing it
 * writes by default is visible on the live site; publish in the admin
 * (partners first, then programmes).
 *
 *   - Partners: creates Pacific Development and Conservation Trust and JICA
 *     Alumni Association of Kiribati (JAAK). Their logos are attached when the
 *     files are in src/seed/assets/; re-run after adding them.
 *   - Naming consent: ticks consent_to_name on the drafts of the three partners
 *     that agreed (confirmed 2026-12-29). Once published, they also appear in
 *     the homepage partner strip.
 *   - Programmes: creates the five new ones, with their photos.
 *     A programme that already exists is left alone.
 *   - American Space Program: adds "Coming up in 2027", partner roles and
 *     the new photo to its draft.
 *   - Partners page: puts the approved "Become a partner" text in its draft,
 *     only while it still holds the original wording.
 *   - With --remove-duplicate only: deletes the unused "U.S. Embassy Suva".
 *     This changes the live Partners page straight away.
 *
 * Saves every programme and partner to backups/ first. Needs the slug,
 * card_summary, dates and next_steps fields deployed. For production, pass a
 * full-access API token and delete it afterwards:
 *
 *   STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node apply-programmes-2027.js --dry-run
 */

const fs = require("fs");
const path = require("path");

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const TOKEN = process.env.STRAPI_API_TOKEN;
const DRY_RUN = process.argv.includes("--dry-run");
const REMOVE_DUPLICATE = process.argv.includes("--remove-duplicate");
const ASSETS = path.join(__dirname, "src", "seed", "assets");

const TRUST = "Pacific Development and Conservation Trust";
const JAAK = "JICA Alumni Association of Kiribati (JAAK)";
const EMBASSY = "US Embassy Suva";

const NEW_PARTNERS = [
  { name: TRUST, logo: "pdct-logo" },
  { name: JAAK, logo: "jaak-logo" },
];

const CONSENTED = [
  "Caritas",
  "Kiribati National Library",
  "Ministry of Environment, Lands & Agricultural Development",
];

const PROGRAMMES = [
  {
    title: "Community Voice for Environmental Action",
    slug: "community-voice-for-environmental-action",
    project_status: "running",
    strategy: "Building Partnership for Impact",
    location: "South Tarawa",
    dates: "September 2026 to June 2027",
    partners: [
      ["Irish Aid", "funder"],
      ["Ministry of Environment, Lands & Agricultural Development", "partner"],
    ],
    photo: "01-community-voice-seawall-cleanup.jpg",
    alt: "Volunteers collecting rubbish along a seawall beside mangroves in South Tarawa",
    card_summary:
      "Local shoreline champions share what is working on their own beaches, through podcasts and short films that support the Ara BikeMarawa Rerei campaign.",
    description: `Most people in South Tarawa already know that litter harms the beach and the lagoon. The harder part is turning that knowledge into everyday habit, and people are more likely to change when they see neighbours doing the same.

This programme gives those neighbours a platform. We work with the Environment and Conservation Division, which leads the Ara BikeMarawa Rerei campaign, to record and share the stories of people caring for their own stretch of coast.`,
    objectives: `- **Make local action visible:** four short films, each following a community champion and the work they lead.
- **Open up the conversation:** four podcast episodes with community leaders and people working on the environment.
- **Bring young people forward:** young presenters will host the interviews.
- **Learn as we go:** we will record what communities do and how people respond, and share the findings with campaign partners.`,
    next_steps:
      "The programme opened with a workshop for shoreline champions in September 2026. Podcast recording is planned for February and March 2027, and episodes will be released from March to May.",
  },
  {
    title: "Centering Women’s Voices: A Gleaning of Cultural Wisdom",
    slug: "centering-womens-voices",
    project_status: "upcoming",
    strategy: "Empowering Leaders & Communities",
    location: "South Tarawa",
    dates: "November 2026 to June 2027",
    partners: [["Oxfam", "funder"]],
    photo: "02-womens-voices-table-detail.jpg",
    alt: "Hands arranging notes on a workshop table beside woven flowers",
    card_summary:
      "Eight podcast conversations and a public panel where I-Kiribati women of different generations talk about leadership, culture, care and a changing climate.",
    description: `Women hold families and communities together across Kiribati, and many lead the response when the sea reaches the house or the well turns salty. Their experience is rarely recorded, and it is seldom heard where decisions are made.

Centering Women’s Voices creates a place for those conversations. Elders, young women, community leaders and people working on climate will speak in their own words, so that what one generation has learned can reach the next.`,
    objectives: `- **Record eight podcast conversations** on women’s leadership, cultural knowledge, care and wellbeing, and climate response.
- **Hold one public panel** where the wider community can listen and take part.
- **Bring generations together,** with older and younger women in the same conversation.
- **Put guests’ safety first.** Guests decide what they share, and sensitive subjects will be handled with care.

This is a pilot. We want to learn how podcasting can work well in Kiribati, and what helps people speak and listen comfortably.`,
    next_steps:
      "The public panel is planned for February 2027. Podcasts will be recorded between March and May, with episodes released from April to June.",
  },
  {
    title: "Growing a Spotlight on Traditional Ecological Knowledge",
    slug: "traditional-ecological-knowledge",
    project_status: "upcoming",
    strategy: "Creating Conditions for Innovation",
    location: "South Tarawa",
    dates: "November 2026 to August 2027",
    partners: [[TRUST, "funder"]],
    photo: "03-traditional-knowledge-breadfruit-palms.jpg",
    alt: "A breadfruit tree and coconut palms against an evening sky",
    card_summary:
      "Knowledge holders, climate practitioners and young hosts record what I-Kiribati know about living with the land and sea, in te taetae ni Kiribati.",
    description: `I-Kiribati have read the tides, the winds and the soil of these atolls for generations. That knowledge is at risk as elders pass on, coastlines wear away and young people grow up further from the practices that carried it.

Much of what has been written down sits in archives or in English reports that few people read. This programme brings the knowledge back into conversation, in our own language and on the phones people already use.`,
    objectives: `- **Record two podcast episodes,** each with a traditional knowledge holder, a local climate practitioner and a young host.
- **Connect old and new,** by setting traditional practice beside the climate work happening today.
- **Develop young hosts,** who will learn to prepare questions, interview elders with respect and take part in production.
- **Protect the knowledge.** Nothing is made public without consent, and we plan to lodge recordings and consent records in Kiribati so that they stay in the country’s care.`,
    next_steps:
      "We are inviting knowledge holders, local experts and young hosts now. Recording and editing are planned for April to June 2027, with the episodes promoted in July.",
  },
  {
    title: "Raising Awareness of Digital Opportunity and Cyber Risks",
    slug: "digital-opportunity-and-cyber-risks",
    project_status: "running",
    strategy: "Enabling Digital Participation",
    location: "Online, for communities across Kiribati",
    dates: "Under way, finishing mid-January 2027",
    partners: [[JAAK, "funder"]],
    photo: "04-digital-videos-spotting-fake-news.jpg",
    alt: 'An Empower Kiribati slide titled "Spotting the fake", comparing two football posts',
    card_summary:
      "Three short videos in te taetae ni Kiribati on staying safe online and making good use of the opportunities the internet brings.",
    description: `The internet reaches many people in Kiribati through a mobile phone. It brings news, learning and ways to earn, and it also brings scams, false information and strangers asking for personal details.

Most advice on staying safe online is in English and written for somewhere else. These videos speak to people here, in our own language, and they are short enough to watch and share on a phone.`,
    objectives: `- **Produce three videos** of three to seven minutes each.
- **Explain online risks plainly,** so that people can spot them and protect themselves and their families.
- **Show what is possible,** from learning new skills to finding opportunities online.
- **Keep the videos free to use,** on this website and our social media, so that schools, churches and community groups can return to them.`,
    next_steps:
      "Work on the videos is under way and due to finish in mid-January 2027. They will be published here and on our Facebook page.",
  },
  {
    title: "Island Launchpad: From Idea to Start-up Enterprise",
    slug: "island-launchpad",
    project_status: "upcoming",
    strategy: "Creating Conditions for Innovation",
    location: "South Tarawa",
    dates: "April to November 2027",
    partners: [
      [EMBASSY, "funder"],
      ["Volunteer Service Abroad", "partner"],
    ],
    photo: "05-island-launchpad-budget-session.jpg",
    alt: "Young people around a library table during a budgeting session",
    card_summary:
      "A start-up programme for 8 to 12 young entrepreneurs, taking them from a first idea to a tested business plan with one-to-one mentoring.",
    description: `There are not enough formal jobs in Kiribati for everyone leaving school, and many young people have an idea for earning their own living. What they often lack is someone to test the idea with, and practical help with prices, customers and records.

Island Launchpad offers that support. It is for people aged 18 to 35 who have a problem they want to solve and are willing to learn by trying. A polished business plan is not needed to apply.`,
    objectives: `- **Explore:** find a real need and work out who the customer is.
- **Validate:** test the idea, set prices and learn digital tools for running a business.
- **Build:** complete a working business plan by the end of a three-day workshop.
- **Refine:** improve the plan through one-to-one mentoring, then present the business in an online showcase.

Participants will also join a peer network, so that they can keep sharing advice and contacts after the programme ends.`,
    next_steps:
      "An open call is planned for April and May 2027, and details of how to apply will be posted here. The workshop is planned for August, mentoring for September, and the online showcase from September to November.",
  },
];

const AMERICAN_SPACE = {
  title: "American Space Program",
  marker: "Coming up in 2027",
  photo: "06-american-space-library-session.jpg",
  alt: "A facilitator leading a session on fake news in the library",
  // The other two keep the "In partnership with" label they have today.
  partners: [
    [EMBASSY, "funder"],
    ["American Spaces", "partner"],
    ["Ministry of Education", "partner"],
  ],
  text: `### Coming up in 2027

The programme continues from this year and has been extended to June 2028. In 2027 we plan 24 sessions, with a target of more than 600 participants.

- **Junior and senior high school students:** one-hour sessions on online safety, technology and pathways to further study.
- **High school students:** hands-on science and technology workshops, including coding and robotics.
- **Young adults aged 18 to 25:** three-hour sessions on leadership, money, digital skills and preparing for work.

Session topics are agreed with the US Embassy before each half-year, so they may change.`,
};

const PARTNERS_PAGE_TEXT = {
  from: "Whether you bring funding, expertise, delivery capacity, or deep community roots — there's a place for you in this work. Let's talk about what we can build together.",
  to: "Whether you bring funding, expertise, delivery capacity, or deep community roots, there is a place for you in this work.",
};

const PROGRAMME_POPULATE = [
  "image",
  "partners",
  "strategy",
  "pillars",
  "testimonials",
  "activities",
]
  .map((key) => `populate[${key}]=true`)
  .concat("populate[partner_links][populate][partner]=true")
  .join("&");

async function api(method, url, body) {
  const isForm = body instanceof FormData;
  const headers = { Authorization: `Bearer ${TOKEN}` };
  if (body && !isForm) headers["Content-Type"] = "application/json";
  const res = await fetch(`${STRAPI_URL}/api${url}`, {
    method,
    headers,
    body: isForm || !body ? body : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${method} ${url} ${res.status}: ${await res.text()}`);
  return res.status === 204 ? null : res.json();
}

/** Every write goes through here, so --dry-run cannot change anything. */
async function write(message, method, url, body) {
  console.log(`${DRY_RUN ? "[dry run] " : ""}${message}`);
  return DRY_RUN ? null : api(method, url, body);
}

const list = async (type, status, populate) =>
  (await api("GET", `/${type}?status=${status}&pagination[pageSize]=100&${populate}`)).data;

async function backUp() {
  const data = {};
  for (const status of ["draft", "published"]) {
    data[status] = {
      projects: await list("projects", status, PROGRAMME_POPULATE),
      partners: await list("partners", status, "populate=*"),
    };
  }
  data.partnersPage = (await api("GET", "/partners-page?status=draft&populate=*")).data;
  const dir = path.join(__dirname, "backups");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `programmes-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
  console.log(`Backed up to ${file}`);
  return data;
}

async function ensureFile(file, alt) {
  const name = path.basename(file);
  const found = await api("GET", `/upload/files?filters[name][$eq]=${encodeURIComponent(name)}`);
  if (found.length > 0) return found[0].id;
  const type = name.endsWith(".png") ? "image/png" : "image/jpeg";
  const form = new FormData();
  form.append("files", new Blob([fs.readFileSync(file)], { type }), name);
  form.append("fileInfo", JSON.stringify({ name, alternativeText: alt }));
  const uploaded = await write(`Upload ${name}`, "POST", "/upload", form);
  return uploaded?.[0].id ?? null;
}

async function ensurePartner({ name, logo }, partners) {
  const existing = partners.find((p) => p.name === name);
  const file = [".png", ".jpg"].map((ext) => path.join(ASSETS, logo + ext)).find(fs.existsSync);
  if (!file) console.log(`No logo for "${name}", so the site shows the placeholder. To add it, put ${logo}.png in ${ASSETS} and run again.`);
  const logoId = file && !existing?.logo ? await ensureFile(file, name) : null;
  if (!existing) {
    const data = { name, role: "funder", consent_to_name: true, ...(logoId && { logo: logoId }) };
    const created = await write(`Create draft partner "${name}"`, "POST", "/partners?status=draft", { data });
    partners.push(created?.data ?? { name, documentId: "dry-run" });
  } else if (logoId) {
    await write(`Add logo to "${name}"`, "PUT", `/partners/${existing.documentId}?status=draft`, {
      data: { logo: logoId },
    });
  }
}

async function recordConsent(name, partners) {
  const partner = partners.find((p) => p.name === name);
  if (!partner) throw new Error(`No partner named "${name}"`);
  if (partner.consent_to_name) return;
  await write(`Record naming consent for "${name}"`, "PUT", `/partners/${partner.documentId}?status=draft`, {
    data: { consent_to_name: true },
  });
}

const partnerLinks = (entries, partners) =>
  entries.map(([name, partner_role]) => {
    const matches = partners.filter((p) => p.name === name);
    if (matches.length !== 1) throw new Error(`Expected one partner named "${name}", found ${matches.length}`);
    return { partner: matches[0].documentId, partner_role };
  });

async function ensureProgramme(programme, { projects, partners }, strategies) {
  const { strategy, partners: links, photo, alt, ...fields } = programme;
  if (projects.some((p) => p.title === fields.title || p.slug === fields.slug)) {
    console.log(`"${fields.title}" already exists, left alone.`);
    return;
  }
  const area = strategies.find((s) => s.title === strategy);
  if (!area) throw new Error(`No area of work named "${strategy}"`);
  const data = { ...fields, strategy: area.documentId, partner_links: partnerLinks(links, partners) };
  if (photo) data.image = await ensureFile(path.join(ASSETS, "programmes", photo), alt);
  await write(`Create draft programme "${fields.title}"`, "POST", "/projects?status=draft", { data });
}

async function updateAmericanSpace({ projects, partners }) {
  const entry = projects.find((p) => p.title === AMERICAN_SPACE.title);
  if (!entry) throw new Error(`No programme named "${AMERICAN_SPACE.title}"`);
  const data = {};
  if (!entry.objectives?.includes(AMERICAN_SPACE.marker)) {
    data.objectives = [entry.objectives?.trimEnd(), AMERICAN_SPACE.text].filter(Boolean).join("\n\n");
    // Only with the first update, so a photo changed later in the admin is kept.
    data.image = await ensureFile(path.join(ASSETS, "programmes", AMERICAN_SPACE.photo), AMERICAN_SPACE.alt);
  }
  if (!entry.partner_links?.length) data.partner_links = partnerLinks(AMERICAN_SPACE.partners, partners);
  if (Object.keys(data).length === 0) {
    console.log(`"${entry.title}" already updated.`);
    return;
  }
  await write(`Update draft of "${entry.title}": ${Object.keys(data).join(", ")}`, "PUT",
    `/projects/${entry.documentId}?status=draft`, { data });
}

async function updatePartnersPage({ partnersPage }) {
  if (partnersPage?.ctaText !== PARTNERS_PAGE_TEXT.from) {
    console.log("Partners page text already changed, left alone.");
    return;
  }
  await write('Update draft of the Partners page: "Become a partner" text', "PUT", "/partners-page?status=draft", {
    data: { ctaText: PARTNERS_PAGE_TEXT.to },
  });
}

async function removeDuplicate(backup) {
  const name = "U.S. Embassy Suva";
  const duplicate = backup.draft.partners.find((p) => p.name === name);
  if (!duplicate) {
    console.log(`Duplicate "${name}" already gone.`);
    return;
  }
  const used = [...backup.draft.projects, ...backup.published.projects].some((project) =>
    [...(project.partners ?? []), ...(project.partner_links ?? []).map((l) => l.partner)].some(
      (p) => p?.documentId === duplicate.documentId,
    ),
  );
  if (used || duplicate.logo) throw new Error(`"${name}" is in use or has a logo; resolve it in the admin.`);
  await write(`Delete unused duplicate "${name}" (live)`, "DELETE", `/partners/${duplicate.documentId}`);
}

async function main() {
  throw new Error("Superseded by apply-our-work-v2.js.");
  if (!TOKEN) throw new Error("Set STRAPI_API_TOKEN");
  const backup = await backUp();
  const { data: strategies } = await api("GET", "/pillars");
  for (const partner of NEW_PARTNERS) await ensurePartner(partner, backup.draft.partners);
  for (const name of CONSENTED) await recordConsent(name, backup.draft.partners);
  for (const programme of PROGRAMMES) await ensureProgramme(programme, backup.draft, strategies);
  await updateAmericanSpace(backup.draft);
  await updatePartnersPage(backup);
  if (REMOVE_DUPLICATE) await removeDuplicate(backup);
  console.log(`Done against ${STRAPI_URL}.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
