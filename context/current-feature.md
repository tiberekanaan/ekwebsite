# Current Feature

**Feature:** Drafts for the About entry, so that saving it rebuilds the site

## Status
- ✅ Completed 2026-12-30 on branch `fix/about-drafts`, merged ff to `main` (`1d87aeb`) and pushed. After the Strapi Cloud redeploy the published text was unchanged; publishing About started a Vercel rebuild within 8 seconds.

## What it is
- **Problem:** the Strapi webhook rebuilds the site on `entry.publish`, `entry.unpublish` and `entry.delete`. The About entry (`basic-page`) had drafts off, so a save sent only `entry.update` and the live page kept the old text.
- **Fix:** `draftAndPublish` is on for `basic-page`. Strapi keeps the published version and copies it as a draft when it restarts.
- **From then on:** editors press Publish on About, like the other pages. Saving a draft no longer changes the live content.

## Open
- `activity` and `tag` also have drafts off, so changes to them wait for the next rebuild. Until then, publish any other entry afterwards.
- Do not unpublish About: the page would lose the Digital Kiribati story.

---

**Previous:** About page refinements: two panels, black Digital Kiribati text, "Our values"

## Status
- ✅ Completed 2026-12-30 on branch `feature/about-refinements`, merged ff to `main` and pushed.
- Source: `about-page-refinements-brief.md`, then `about-page-final-touches-brief.md` (user, 2026-12-30). All copy is approved: use it verbatim.

## What it is
- **Why we exist:** the two columns are now panels, "What we face" and "What we can decide" (`WhyWeExist.astro`).
- **Digital Kiribati section:** all text is `#111111`. The text no longer fades in on scroll.
- **Mission and vision:** removed.
- **Our values:** `components/about/OurValues.astro` replaces "How we're different". The copy is in code.
- **Final touches:** new hero line without the three labels, new belief line, thin pale border on "Solutions with communities", and a closing section headed "Come and be part of it."
- **Cards:** fade in once and lift on hover. They use their own script, because `data-reveal` hides elements until JavaScript runs.
- **Strapi:** the old mission, vision and "How we're different" text was removed from the `basic-page` entry on 2026-12-30, after the merge. It now holds only the title and the Digital Kiribati story. The old entry is in `backend/backups/about-trim-*.json` (not in Git). (Since the drafts fix above, only Publish changes the live site.)

## Open
- **To do (user):** delete the Strapi API token and remove it from `backend/.env`.

---

**Previous:** Why we exist: replaces the nine-step challenge sequence on About and Home

## Status
- ✅ Completed 2026-12-30 on branch `feature/why-we-exist`, merged ff to `main` and pushed.
- Source: `why-we-exist-implementation-brief.md` (user, 2026-12-30). About and Home copy are approved: use them verbatim.

## What it is
- **About:** `components/about/WhyWeExist.astro` holds "Why we exist" (`#why-we-exist`) and "How we do it", under the hero. The page's one closing section is "Kiribati will be changed by I-Kiribati people."
- **Home:** `WhyWeExistBlock.astro` keeps its layout with new copy.
- The copy is in code, with no scroll reveals. `ChallengeCycleBlock.astro` and `lib/challenge.ts` are deleted.
- **Strapi is unchanged.** The Homepage `blocks.challenge-cycle` entry still holds the old text, but nothing shows it.

## Open
- Decide whether to remove the unused Challenge entry in Strapi.

---

**Previous:** Get involved: invite visitors to take part instead of asking for funding

## Status
- ✅ Completed 2026-12-30 on branch `feature/get-involved`, merged ff to `main` (`01ebd19`) and pushed. `apply-get-involved.js --publish` ran the same day; all checks passed on the live site.
- **To do (user):** send a test message from `/contact` and confirm it arrives at `inquiry@empower.org.ki`; delete the Strapi API token and remove it from `backend/.env`.
- Source: `get-involved-implementation-brief.md` (user, 2026-12-30). Copy is approved: use it verbatim. It replaces the "Work with us" brief.

## What it is
- New page `/get-involved` (copy in code). Home, About, Our Partners, Contact, News, header and footer point to it or change wording.
- The three homepage closing cards are links to `/get-involved`, communities first.
- The footer has a `Contact` link, because the header button no longer goes to the form.
- Contact form emails go to `inquiry@empower.org.ki`, the address shown on the site (was `external-affairs@`).
- The published Strapi copy is recorded in `backend/get-involved-copy.json`; the old text is in `backend/backups/`. From now on, edit it in the admin.
- **Gotcha:** About (`basic-page`) has no drafts in Strapi. Saving it changes the live site at once.

## Open
- `feature/partner-with-us` asks visitors to partner and fund, which this brief ends. Decide what happens to it.
- After the 2027 outer islands consultations: change that line on About to the past tense and name the islands.

---

**Previous:** Our Work, version 2: Current and Past programmes, area filters, Upcoming cards; Partners page logo wall

## Status
- ✅ Completed 2026-12-29 on branch `feature/our-work-programmes`, merged ff to `main` (`3f50f25`) and pushed. `apply-our-work-v2.js --publish` ran against production the same day; live pages checked.
- **Still a draft:** Traditional Ecological Knowledge and its funder (see "Waiting for").
- **To do (user):** delete the Strapi API token and remove it from `backend/.env`.
- Source: `our-work-developer-instructions-v2.md` with `layout-a-desktop.png` and `layout-a-phone.png` (user, 2026-12-29). Replaces version 1.

## What it is
- **Our Work:** Current programmes (running, then upcoming) and Past programmes, with filter buttons by area. The homepage's `/our-programs#<area>` links open with that filter on.
- **Upcoming** (also `planned`, `agreed_not_started`): short card without a link; the page returns 404 and is left out of the sitemap, partner pages and counts. Changing the status to Running and publishing opens the page.
- **Components:** a programme with `component_of` set is part of another one and is left out of lists and counts. A completed programme with components is a panel on Our Work; its own address redirects there.
- **Strapi (Programme):** new `year`, `funding_note`, `funding_periods`, `show_funder_when_upcoming`, `component_of`, `component_name`. From version 1: `slug`, `card_summary`, `dates`, `next_steps`, `featured`, status `upcoming`.
- **Rename:** "Empowering Community Leadership" is now "Empowering Community Leaders", including participant credit lines and the news story. Quotes and page addresses are unchanged.
- **Homepage:** "Featured projects" shows up to four programmes marked `featured`, running first.
- **Partners page:** `PartnerWall.astro` logo wall; `partnerLogoSrc()` gives a placeholder when there is no logo.
- **Draft previews:** Vercel previews read draft programmes, partners and news (`STRAPI_DRAFTS`). Saving a draft does not rebuild a preview; redeploy it.
- **Gotcha:** Strapi's Public role can read drafts with `?status=draft`, and published entries in full. The page text and exact dates of upcoming programmes were therefore emptied; the text is in `backend/backups/`.
- **Gotcha:** once Strapi Cloud had the new `slug` field, production builds of the old code on `main` failed: `...rest` overwrote the title-based slug with Strapi's empty one. Fixed on `main` first (`6f4df8b`). A Strapi field with the same name as one the site generates needs the site code ready before it.
- **Gotcha:** `seedMarqueePartners` in `backend/src/index.ts` recreated "U.S. Embassy Suva" at every Strapi start. It now names the kept entry, "US Embassy Suva".

## Rollout order (done)
1. Strapi fields to `main`; wait for Strapi Cloud.
2. `node backend/apply-our-work-v2.js` (drafts), push the branch, share the preview, get approval.
3. Merge to `main`; wait for Vercel and Strapi Cloud. The workshop pages need the new site code before their new names are published, or their addresses break.
4. `node backend/apply-our-work-v2.js --publish`: publishes in the right order and deletes the duplicate US Embassy entry. Then delete the API token.

## Decisions
- Community Empowerment deleted (user, 2026-12-29). JAAK keeps the placeholder logo for now (user, 2026-12-29).
- Caritas, Kiribati National Library and the Ministry of Environment agreed to be named (user, 2026-12-29).
- Photos 5 and 6 stay out of Git (public repo).

## Waiting for
- Whether the Traditional Ecological Knowledge card must name its funder. It and the Trust stay as drafts.
- The American Space end date (June 2028); its page is unchanged until then.
- Workshop dates: the news story gives 7 and 8 July (faith-based) and 30 and 31 July (community-based); the programme pages say 2 and 3 July, and July.

---

**Previous:** Homepage "Our impact" cards and new hero photo

## Status
- 🚧 Going live 2026-12-29 on branch `feature/impact-cards`, in the order below. Kept apart from the unfinished `/partner-with-us` page.

## What it is
- Impact is a card layout in the site's own colours, replacing the voyage line. `metrics` holds the lime card (first) and the three small cards.
- New Strapi fields `coreTitle` and `coreMetrics` hold the "Trained in our core areas" card, hidden while empty.
- Cards use the "Work with us" hover on an inner element, because the `[data-reveal]` transition would replace it. Figures stay static (donor-review decision).
- Hero photo is `hero-cleanup.jpg`, served at 640 to 2048 px wide.
- All seven figures confirmed by the user 2026-12-29.

## Rollout order
1. Backend fields to `main` on their own; wait for Strapi Cloud.
2. Frontend to `main`.
3. `node backend/apply-impact-figures.js --dry-run`, then without the flag, against production with a fresh token.

---

**Planned, own branch:** Partner with us page (2027 campaign brief, section 3)

## Status
- 📝 Planned 2026-12-28, awaiting approval. No code changed. Branch when approved: `feature/partner-with-us`. Needed live by 2027-01-11.
- Stays on its branch and Vercel preview until the final text, numbers and photos are in. Nothing links to it before then.

## Goal
- One page at `/partner-with-us` that tells a donor or regional partner who we are, proves we deliver, and gives a clear next step. The ads point here instead of `/about`.
- Loads in under 3 seconds on a phone, and matches the site's existing look.

## Approach
- **Prerendered page.** On-request pages here have taken about 3.6 s on a cold start, too slow for ad traffic. The form therefore submits from the browser through an Astro Action. Without JavaScript, visitors see the email address instead.
- **Reuse before building.** Impact figures, partner strip and the three "ways to partner" cards read the homepage's Strapi content, so one edit updates both pages.
- **New copy lives in code for launch,** like the policy pages. Making it editable in Strapi can follow; it would add a content type and another backend deploy.

## Sections
| # | Section | Source | Needs from Kanaan |
| --- | --- | --- | --- |
| 1 | Hero: "Partner with Empower Kiribati", one line, photo, button to the form | New; homepage hero style | Photo |
| 2 | Who we are: three lines and registration details | New; the brief gives the content | Approve text |
| 3 | Impact: four figures with an "as of" month | Homepage impact entry | Confirmed numbers and month |
| 4 | Results: two or three programme cards | Programme entries: photo, link, funder if they agreed to be named | Which programmes; one sentence and one number each |
| 5 | Partner strip | `PartnerMarqueeBlock`, unchanged | Nothing |
| 6 | Ways to partner: three cards | Homepage `blocks.close` cards | Nothing |
| 7 | Accountability: safeguarding, privacy, how funds are reported | Existing links plus one new line | The reporting line |
| 8 | Enquiry form | New | Nothing |
| 9 | Follow our work: LinkedIn and Facebook buttons | Links from Strapi Global | Nothing |

## Steps
1. **Backend fields** (`web-form` schema and generated types)
   - Add optional `organisation`, `country`, `enquiry_type` (Funding / Delivery partnership / Community request / Other). Existing entries and the contact form are unaffected.
   - Ship this first, on its own: Strapi rejects fields it does not know, so the form fails if the page goes live before the backend deploy (about 15 minutes).
2. **Form action** (`src/actions/index.ts`)
   - New `submitEnquiry` beside `submitContact`; both share the save and email code. Emails go to external-affairs@empower.org.ki with the enquiry type in the subject. Same hidden spam field.
3. **Shared content** (`src/lib/homepage.ts`)
   - Small fetch for the homepage's impact, close and partner-strip entries, with the current defaults as fallback.
4. **Page and sections** (`src/pages/partner-with-us.astro`, `src/components/partner/`)
   - Build the sections above. The form shows field errors and a success message in place, blocks double submits, and carries the privacy notice.
   - Missing content shows as `[CONFIRM]` on the preview.
5. **Share preview** (`src/pages/og/[...slug].png.ts`)
   - Add this page to the generated share images. A supplied 1200 x 630 image can replace it later.
6. **Links, at launch** (Strapi admin, no code)
   - Homepage hero second button: `/contact` → `/partner-with-us`.
   - Header button: "Contact" → "Partner with us"; Contact moves into the menu.
   - Partners page button → `/partner-with-us`.

## Decisions needed
1. **Header button:** replace the lime "Contact" button with "Partner with us" and move Contact into the menu? Planned as yes; two buttons would crowd the header on smaller screens.
2. **Partner figure:** the homepage says "3 funding partners", but Strapi lists more funders than that. Which number is right?
3. **Results cards:** suggested are Empowering Community Leadership (funder: New Zealand High Commission) and the American Space Program, whose entry already records 714 participants and 24 workshops but has no partner linked. Confirm the choice, the numbers and who may be named.

## Checks before merge
- `pnpm check`, `pnpm build`, backend type check.
- Form tested with stand-ins for Strapi and Resend, **with all other network calls blocked**: valid, invalid, spam field, Strapi down, double click.
- Browser at 1440 and 390: layout, keyboard use, cookie banner, ad link tags kept.
- Load time on a throttled mobile connection against the Vercel preview: under 3 seconds.
- After the backend deploy and launch: one real enquiry by the user, confirmed in the inbox and in Strapi.

## Not included
- Meta Pixel events (`partner_page` view, Lead, Follow clicks). The form's success point and the Follow links are where they will attach once the Pixel ID exists.
- Organisation and enquiry type on the general contact form (January list). Step 1 prepares the fields.
- Share images for other pages (brief, section 4).

---

**Previous:** Contact form emails go to external-affairs@empower.org.ki

## Status
- 🚀 Merged ff to `main` and pushed 2026-12-28 (branch `fix/contact-form-email`); **sending waits on the Resend setup below**. `astro check` clean (pre-existing Search error only); build passes; sending tested with stand-ins for Strapi and Resend (sent, key missing, Resend refusing, Strapi down, invalid input).
- **Emails start only after setup (user):** empower.org.ki is verified in Resend (2026-12-28, DNS records confirmed). `EMAIL_API_KEY` added and redeployed. Still to do: a real test message.
- **Address corrected 2026-12-28** (branch `fix/external-affairs-email`): the right mailbox is `external-affairs@`, with a hyphen. Strapi Global `generalEmail` holds the old spelling and overrides the code in the footer and privacy policy; it must be changed in the admin (user).
- **Clean-up (user):** delete the "Test Person" entry (t@example.com) in Strapi → Web Form. A test run posted it to production by mistake.
- Files: `frontend/src/actions/index.ts`, `frontend/.env.example`, this doc.

## What it is
- Sender was Resend's test address and the recipient a personal Gmail. Now from `website@empower.org.ki` to `external-affairs@empower.org.ki`; replies go to the visitor.
- A missing key is now logged instead of skipped silently. The visitor still sees success, since the message is saved in Strapi.
- **Gotcha:** `STRAPI_URL` is fixed into the build (`access: 'public'`), so setting it at runtime does nothing. Tests of a production build must block network calls to Strapi.

---

**Previous:** Cookie consent and privacy policy (2027 campaign brief, section 2)

## Status
- ✅ Completed 2026-12-28 on branch `feature/cookie-consent`, merged ff to `main` and pushed. Policy wording approved by the user (180-day audiences, 24-month analytics). Web Analytics Plus is on (UTM query confirmed), which the 24 months depends on.
- `astro check` clean (pre-existing Search error only); build passes; browser tests at 1440 and 390 cover the flows under "Checks before merge", plus GA with a dummy ID. Vercel's real script checked on the preview: nothing before Accept, one script, one page view per page, nothing after withdrawal.
- Found, not fixed: `EMAIL_API_KEY` is not among the Vercel project's variables, so contact form emails are probably not sent (messages are still saved in Strapi); the code sends from Resend's test address to a personal Gmail.
- Files: `frontend/src/lib/consent.ts` (new), `frontend/src/components/layout/ConsentedVercelAnalytics.astro` (new), `frontend/src/components/layout/Analytics.astro`, `frontend/src/components/ui/overlay/ConsentBanner/ConsentBanner.astro`, `frontend/src/config/consent.config.ts`, `frontend/src/layouts/BaseLayout.astro`, `frontend/src/components/empower/Footer.astro`, `frontend/src/components/policy/PolicyLayout.astro`, `frontend/src/pages/{privacy-policy,contact}.astro`, `frontend/astro.config.mjs`, `frontend/.env.example`, this doc.
- For the Pixel: use `hasConsent('marketing')` from `src/lib/consent.ts` and the `consent-updated` window event.

## Goal
- Nothing that tracks a visitor loads until they press Accept. Declining is as easy as accepting, and the choice can be changed from the footer.
- The privacy policy explains the tracking and carries a "Last updated" date. The contact form says how the message is used.

## What exists today
- The Velocity `ConsentBanner` is mounted in `BaseLayout`, so it covers every page, but `PUBLIC_CONSENT_ENABLED` defaults to false and it does not render on the live site.
- Vercel Analytics is live and loads for everyone. GA4 is supported in code but not on the live homepage. No Meta Pixel.
- Problems to fix before switching the banner on:
  - **Mode:** `consent_mode_v2` loads Google scripts before consent. `strict` is the mode the brief needs.
  - **Double binding:** `initConsentBanner` runs twice on first load, and each run has its own `bindController`, so one click on Accept is handled twice.
  - **Double GA load:** in strict mode, a returning visitor who saves settings again gets GA injected a second time (`Analytics.astro` never sets `__consentAnalyticsInjected`).
  - **Withdrawal:** declining after accepting leaves loaded scripts running and their cookies in place.
  - **Copy:** the banner claims "personalized content", and there is a Preferences category nothing uses.

## Steps
1. **Consent settings** (`src/config/consent.config.ts`, `astro.config.mjs`, `.env.example`)
   - Mode `strict`; storage key `ek-consent`; categories Necessary, Analytics, Marketing (Preferences dropped).
   - Default `PUBLIC_CONSENT_ENABLED` to true and `PUBLIC_PRIVACY_POLICY_URL` to `/privacy-policy`, so no Vercel setting is needed. First check Vercel has no value overriding them.
   - Banner text: "We use cookies and similar tools to measure visits and to show Empower Kiribati ads to people who have visited this site. They load only if you accept."
2. **Banner behaviour** (`ConsentBanner.astro`, `Analytics.astro`)
   - Fix the double binding and the double GA load.
   - Buttons "Accept" and "Decline" with the same size and weight; "Choose" opens the per-category settings.
   - On withdrawal: save the choice, expire the `_ga*`, `_fbp` and `_fbc` cookies, reload the page.
   - Restyle to the ek palette; check keyboard use, focus and the 390px layout.
3. **Gate Vercel Analytics** (`BaseLayout.astro`)
   - Replace `<VercelAnalytics />` with a script that calls `inject()` from `@vercel/analytics` once Analytics is accepted. Confirm page changes through `ClientRouter` are still counted, once each.
   - The existing `consent-updated` event and stored choice are what the Pixel will use for Marketing in the next feature. No Pixel code here.
4. **Footer link** (`Footer.astro`, `ConsentBanner.astro`)
   - Add a "Cookie settings" button beside Privacy Policy that opens the settings. Remove the floating shield button, which it replaces.
5. **Privacy policy** (`privacy-policy.astro`, `PolicyLayout.astro`)
   - Optional `lastUpdated` prop on `PolicyLayout`, shown at the top; used only on this page.
   - Insert the new section below as section 3 and renumber the rest to 4–8.
6. **Contact form notice** (`contact.astro`)
   - Under the form: "We use your details only to reply to your message and keep a record of it. Read our Privacy Policy."

## Draft policy section (for Kanaan's approval)

> **3. Cookies, Analytics & Advertising**
>
> When you first visit, we ask whether you accept analytics and advertising tools. They load only if you accept. The site works the same if you decline.
>
> - **Analytics:** We use Vercel Web Analytics to count visits and see which pages are read. It records the pages visited, the referring site or campaign link, device and browser type, and approximate location.
> - **Advertising:** We use the Meta Pixel, provided by Meta, to measure our Facebook and Instagram campaigns and to show Empower Kiribati ads to people who have visited this site. It records pages visited, device and browser information, approximate location, and actions such as submitting our contact form or following a link to our social media pages. We never send Meta your name, email address, or message. Meta may link this information to your Facebook or Instagram account and process it outside your country under its own privacy policy.
> - **How long it is kept:** The Meta Pixel cookie lasts up to 90 days. We keep past visitors in our advertising audiences for up to 180 days. We can view analytics records for up to 24 months. Your cookie choice is saved in your browser until you change it or clear your browser data.
> - **How to opt out:** Choose Decline, or open "Cookie settings" at the bottom of any page at any time. You can also change your ad preferences in your Facebook or Instagram account settings.

The Meta Pixel bullet must go live no later than the Pixel. If the Pixel slips, it is still accurate enough to publish, because the tool loads only on acceptance.

## Decisions needed
1. **Vercel Analytics waits for Accept:** approved 2026-12-28.
2. **Vercel only, no GA4:** approved 2026-12-28. The account is on Vercel Pro, whose docs show a 12-month reporting window and no UTM reports; those need Web Analytics Plus ($10/month, 24 months). User chose Plus 2026-12-28.
3. **Policy wording:** approved 2026-12-28, which is the "Last updated" date. In Meta Ads Manager, set website audiences to 180 days or less.

## Checks before merge
- `pnpm check` and `pnpm build`.
- In a browser at 1440 and 390, watching network requests and cookies:
  - Before a choice, and after Decline: no request to `/_vercel/insights`, Google or Meta.
  - After Accept: analytics loads once and counts each page change once.
  - Reload and page changes: the choice is remembered and the banner stays away.
  - Footer "Cookie settings" reopens the choice; withdrawing stops the tools and clears their cookies.
  - Banner works by keyboard and does not cover the contact form's button on a phone.
- Vercel's script is served only on Vercel, so repeat the Accept check on a preview deployment.

## Not included
- Meta Pixel and its events (section 1), Partner with us page (section 3), extra contact form fields and email address (section 5).
- Asking again after a set period. Some regulators recommend this; it was not confirmed for Ireland.
- Consent for embedded YouTube and Vimeo videos. The resource pages can embed them, and those players may set cookies; needs its own decision if such videos are published.
- The policy text is a draft, not legal advice. Irish guidance found (2020) asks for a reject or manage option as prominent as Accept, which this plan meets; check the regulator's site for anything newer.

---

**Previous:** Safety of Vulnerable Persons links open the Google Drive master document

## Status
- ✅ Completed 2026-11-26 on branch `fix/safety-policy-drive-link`, merged ff to `main` and pushed. `astro check` clean (pre-existing Search error only); build passes; footer (every page) and the Privacy Policy link to the Drive file with `target="_blank"`; nothing links to `/safety-of-vulnerable-persons` any more.
- Files: `frontend/src/lib/policies.ts` (new), `frontend/src/components/empower/Footer.astro`, `frontend/src/pages/privacy-policy.astro`, this doc.

## What it is
- **Why:** the policy is maintained in Google Drive; linking there means updates show without a site change.
- `SAFETY_OF_VULNERABLE_PERSONS_URL` in `src/lib/policies.ts` (single place to change the link). Footer link and the Privacy Policy's in-text link use it, open in a new tab (`rel="noopener noreferrer"`, screen-reader "(opens in a new tab)").
- **The on-site page stays** at `/safety-of-vulnerable-persons` (user decision: exists, unused). It is still in the sitemap, so search engines can find this older copy.
- A brief detour (restoring the page's original PDF wording) was undone at the user's request; the page is unchanged from `main`.

---

**Previous:** New partner role "partner"; American Council for International Education Kiribati joins the logo strip

## Status
- 🚀 Merged ff to `main` and pushed 2026-11-26 (branch `feature/partner-role`); **script run against production pending** the Strapi Cloud deploy and a fresh token. Schema JSON valid, backend `tsc` clean, `astro check` clean (pre-existing Search error only), build passes. The script was not run locally (local Strapi was not running).
- Files: `backend/src/api/partner/content-types/partner/schema.json`, `backend/types/generated/contentTypes.d.ts`, `backend/apply-partner-marquee.js`, `backend/src/seed/assets/acie-kiribati-logo.jpg` (new), `frontend/src/content.config.ts`, `frontend/src/components/blocks/PartnerMarqueeBlock.astro`, this doc.

## What it is
- **Schema:** partner-level `role` enum gains `partner` (funder / government / in_kind_donor / co_implementor / partner). Frontend Zod enum widened; the logo strip now shows funder, government **and partner** roles (consent still required). Nothing else reads this field.
- **Data (`apply-partner-marquee.js`):** creates American Council for International Education Kiribati (role partner, consent true, user-supplied logo, 709×709 JPEG on its own red square, uploaded as-is since the red field is part of the mark). Re-deletes the duplicate "U.S. Embassy Suva", which reappeared after the first deletion (funder, consent true, no logo, rendered as a text label in the strip); same guard (no logo, no programme links). Deletion re-approved by the user. If it comes back again, someone is recreating it in the admin.

## Rollout
1. Merge + push → Strapi Cloud deploys the enum (~15 min).
2. `STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node backend/apply-partner-marquee.js` (fresh full-access token; delete after). Run before the deploy finishes, the ACIE create 400s on the unknown role value.

---

**Previous:** Privacy Policy contact card removed

## Status
- ✅ Completed 2026-11-26 on branch `fix/privacy-contact-card`, merged ff to `main` and pushed. `astro check` clean (pre-existing Search error only); build passes; the only `<address>` left on the page is the footer's.
- Files: `frontend/src/pages/privacy-policy.astro`, `frontend/src/components/policy/PolicyLayout.astro`, this doc.

## What it is
- The "Technology Steward / Compliance Lead" card (name, legal entity, address, website, email) is gone at the user's request. The "Privacy Inquiries & Escalations" bullet, which ended "may contact:", now ends "may contact us at <general email>." so a privacy request route remains (Global `generalEmail`). Unused `address` styles removed from `PolicyLayout`.

---

**Previous:** Safeguarding policy page retitled "Safety of Vulnerable Persons"

## Status
- ✅ Completed 2026-11-26 on branch `fix/safety-policy-title`, merged ff to `main` and pushed. Build passes; page `<title>` verified.
- Files: `frontend/src/pages/{safety-of-vulnerable-persons,privacy-policy}.astro`, this doc.

## What it is
- Page heading and `<title>` "Policy for Safety of Vulnerable Persons" → "Safety of Vulnerable Persons" (matches the footer link). The Privacy Policy's in-text link now reads "our Safety of Vulnerable Persons policy". URL unchanged.

---

**Previous:** Policy pages in first person; overview tables removed

## Status
- ✅ Completed 2026-11-26 on branch `fix/policy-pages-voice`, merged ff to `main` and pushed. `astro check` clean (pre-existing Search error only); build against production Strapi passes; neither page renders a table.
- Files: `frontend/src/pages/{privacy-policy,safety-of-vulnerable-persons}.astro`, `frontend/src/components/policy/PolicyLayout.astro`, this doc.

## What it is
- **Title:** "Website Privacy Policy" → "Privacy Policy" (it lives on the website).
- **Voice:** body copy rewritten from "Empower Kiribati …" / "the organization …" to "we / our" on both pages. Meta descriptions (search results), the privacy contact card and the footer keep the organization's name.
- **Tables reviewed, both removed:** every privacy-table row repeats the body (address → contact card, Data Protection Act → sections 6–7, oversight roles → sections 5–7, scope → sections 2 and 5). The vulnerable-persons table held two facts found nowhere else, the Guidance Circle and "elderly", so they moved into a short opening paragraph with the scope and audience. Table CSS removed from `PolicyLayout`.
- The privacy page's link to the other policy now uses its real title, "Policy for Safety of Vulnerable Persons".

---

**Previous:** Footer policy links (Privacy Policy, Safety of Vulnerable Persons) replace the "Mauri from Kiribati" tagline

## Status
- ✅ Completed 2026-11-26 on branch `fix/footer-tagline`, merged ff to `main` and pushed. `astro check` clean (pre-existing Search error only); build against production Strapi passes; both pages in the sitemap; Playwright screenshots at 1440/390, no horizontal scroll.
- Files: `frontend/src/components/empower/Footer.astro`, `frontend/src/components/policy/PolicyLayout.astro` (new), `frontend/src/pages/{privacy-policy,safety-of-vulnerable-persons}.astro` (new), this doc.

## What it is
- **Tagline removed:** the footer bottom bar no longer renders Global `footerTagline` (field stays in Strapi, unrendered). Its place holds the two policy links.
- **Pages:** `/privacy-policy` ("Website Privacy Policy") and `/safety-of-vulnerable-persons` ("Policy for Safety of Vulnerable Persons"), copy from the user's two PDFs (2026-11-26). Prerendered, copy in code (`basic-page` is a single type used by About; a CMS policy type is the planned Phase-3 item). Shared `PolicyLayout`: PageHeader banner + `max-w-3xl` body, numbered h2s, bold lead-in bullets, overview tables as row-header tables (stack on phones, header row hidden), privacy contact as a mist `<address>` card.
- **User decisions:** U.S. English kept as written; the staff name and personal email removed from the privacy contact (role + general email from Global `generalEmail` instead); `www.digitalkiribati.org` → `empower.org.ki`, with "Empower Kiribati (Digital Kiribati Inc)" naming the legal entity.
- **Formatting fixes only:** PDF line-break joins repaired ("role-accountability", "non-discrimination"), the Google-Docs "Person" chip dropped; the privacy policy's mention of the Safeguard of Vulnerable Persons Policy links to the new page.
---

**Previous:** Partner strip — seamless loop, taller centred section, "Our partners" as a landing h2

## Status
- ✅ Completed 2026-11-26 on branch `fix/partner-marquee-loop`, merged ff to `main` and pushed. Build against production Strapi passes; loop geometry measured in Playwright at 1440/390 (second set starts at exactly half the track width, 16/16 logos loaded). **CMS edit needed:** the live heading comes from the marquee block's `eyebrow` field ("Our funding and government partners"); change it to "Our partners" in the admin.
- Files: `frontend/src/components/blocks/PartnerMarqueeBlock.astro`, this doc.

## What it is
- **The hitch:** the track had `gap-6` between its two sets while each set also carried `pr-6`, so the track was 2 sets + 24 px and the -50% reset jumped 12 px. Track gap removed. Logos were `loading="lazy"`; images clipped by the overflow can load only as they scroll in, so they popped in mid-strip. Now eager.
- **Section:** `py-20` → `py-28` with `min-h-[32rem]` and the content centred vertically; heading-to-strip gap `mb-11` → `mb-14`.
- **Heading:** now the landing h2 style (gradient ek-800 → ek-500, serif, `text-4xl sm:text-5xl`), fallback "Our partners" (sentence case like the other landing headings).

---

**Previous:** Hide the homepage testimonial section; partner strip takes its paper background

## Status
- ✅ Completed 2026-11-26 on branch `fix/drop-testimonials`, merged ff to `main` and pushed. `astro check` clean (pre-existing Search error only); build against production Strapi passes. No CMS change.
- Files: `frontend/src/pages/index.astro`, `frontend/src/components/blocks/PartnerMarqueeBlock.astro`, this doc.

## What it is
- `TestimonialsBlock` no longer renders on the homepage ("not needed for now"). The CMS `blocks.testimonials` entry is still spliced out of the zone, so it can't fall through; component and Strapi data stay for later.
- Partner strip `bg-white` → `bg-ek-paper` (the testimonial's colour); its top hairline dropped, since white teaser → paper strip already marks the seam. Order now: … white Why-we-exist teaser → paper partners → dark close.

---

**Previous:** Partner logo strip — make it move, add Irish Aid, show the US Embassy and American Spaces

## Status
- ✅ Completed 2026-11-26 on branch `fix/partner-marquee`, merged ff to `main` and pushed. `backend/apply-partner-marquee.js` **ran against production** (Irish Aid + Oxfam created, VSA logo replaced, US Embassy Suva + American Spaces → funder, duplicate "U.S. Embassy Suva" deleted); a second run was a no-op. Strip now shows 9 partners. Marquee speed 46 s → 34 s per loop (~18 px/s, user request). `astro check` clean (pre-existing Search error only); build passes. **The token was pasted in chat — user to delete it in Strapi Cloud admin.**
- Files: `frontend/src/components/blocks/PartnerMarqueeBlock.astro`, `backend/apply-partner-marquee.js` (new), `backend/src/seed/assets/{irish-aid,oxfam,vsa}-logo.png` (new), this doc.
- Follow-up: the Ministry of Education, NZ High Commission, MWYSSA and American Spaces logos render small because their uploaded files carry wide margins — re-upload cropped versions.

## What it is
- **Not moving:** only 4 partners qualified (funder/government + consent) and the strip only animated from 6. Now it scrolls from 2, repeating the set to at least 8 plates per loop copy so there is never a gap; only the first occurrence of each partner is exposed to screen readers.
- **Missing logos (production data):** "US Embassy Suva" (logo, linked to American Space Program) and "American Spaces" had no role → set to funder (user decision). "U.S. Embassy Suva" was an unused duplicate (no logo, consent false, no links) → deleted (user decision), guarded so it is only deleted while still unused. Irish Aid had no entry → created (funder, consent) with the user's logo.
- **Second batch (user-supplied):** Oxfam (no entry existed → created, funder + consent, assumed from the user sending the logo for the strip) and a clean Volunteer Service Abroad logo (replaces the padded one, which rendered tiny). Exported the same way: `oxfam-logo.png` 333×370, `vsa-logo.png` 512×141.
- **Logo file:** the supplied `irish.svg` wraps a 476 px bitmap in a 75×75 frame with wide margins; exported as a trimmed 504×285 transparent PNG at native resolution (upscaling only blurred it).

---

**Previous:** Remove eyebrow labels site-wide; drop the hero Latest pill and location chip

## Status
- ✅ Completed 2026-11-26 on branch `feature/remove-eyebrows`, reviewed by the user on the dev server, merged ff to `main` and pushed. `astro check` clean (pre-existing Search error only); build against production Strapi passes. No CMS change.

## What it is
- **Why:** the user sees the small-caps + wave-glyph eyebrows above every heading as typical AI design.
- **Removed:** every `<Eyebrow>` (landing blocks, About, Contact, 404, Partners, Programmes, Resources) and the `eyebrow` prop of `PageHeader` (inner-page banners keep title, back link, meta); `components/empower/Eyebrow.astro` deleted. Programme banners no longer show their strategy and article banners their category (both came through the eyebrow).
- **Sole labels kept as plain headings** (user decision): partner strip, "In their words", Resources "Guides & articles" / "Videos, downloads & links", article "On this page" / "Related articles" — `font-serif text-2xl font-bold text-ek-800` (TOC label `text-sm font-semibold`).
- **Hero:** eyebrow, "Latest" news pill and "South Tarawa · Kiribati" photo chip removed; reveal delays moved up one step. CMS `eyebrow` / `photoLabel` fields stay in Strapi, unrendered (hero `heritage` pattern). `ChallengeCycleBlock` lost `eyebrowOverride`.
- **Work-with-us contact strip removed** (user: the footer covers it): "Talk to us directly", the "Start a conversation" mailto button, Email/Phone/Office rows and the UTC+12 note; the heading + three route cards stay. `index.astro` no longer fetches Global for it. CMS `buttonText`/`buttonLink`/`contactHeading`/`contactText` stay in Strapi, unrendered. Side effect: `partnership@` no longer appears on the homepage (the footer shows the general address).
- **Hero: full-bleed photo under one even `ek-900/70` overlay** (user's reference; the old heavy mask + three scrims + radial glow read as AI-generated). No gradients or fades; leaf watermark removed; one image for all sizes (`object-[50%_65%]`), drift kept; text block `max-w-[40rem]`, vertically centred; lede now pure white. **Contrast measured, not assumed:** a Playwright script hid the text, screenshotted the hero with the drift frozen at its most zoomed frame, and composited each text colour over every background pixel in its box. Worst case at 1440 / 1024 / 390: headline 6.08:1, lime emphasis 4.01:1 (large text, needs 3), lede 6.08:1, secondary button ≥ 6.08:1, header nav (white/85) 4.94:1 — all pass WCAG AA. At 65% the lede (4.36) and nav (4.24) failed, hence 70% + white lede. Two earlier options were built and set aside: a flat colour block (C) and a soft side fade (copies in the session scratchpad only).
- **"Our impact so far" note removed** (the "All of this work has been on South Tarawa…" counting-method paragraph; CMS `note` stays in Strapi, unrendered). The section keeps its previous height via `min-h-[1218px] lg:min-h-[715px]` (measured before the change: 715px at 1440/1024, 1218px at 390; identical after) with the content centred and the heading-to-timeline gap widened to `lg:mb-20`.
- **Left alone:** other condensed caps that are not section eyebrows — route-card audience labels, quote attribution, news dates, contact row labels, partner role chips.

---

**Previous:** Real 404s on detail pages (build-plan #21)

## Status
- ✅ Completed 2026-11-26 on branch `fix/detail-404s`, verified locally by the user, merged ff to `main` and pushed. Build passes against production Strapi.
- Files: `frontend/src/pages/{our-programs/[slug],blog/[id],resources/[id]}.astro`, this doc.

## What it is
- Unknown URLs on these three on-request pages returned 500 live: `Astro.rewrite('/404')` to a prerendered page is forbidden. Now `new Response(null, { status: 404 })`, which serves the prerendered 404 page (the news page's fix).
- `events/[id]` and `our-partners/[id]` are prerendered and already 404; unchanged.

---

**Previous:** SEO indexing fixes — canonical address guard, complete sitemap, NGO + NewsArticle structured data

## Status
- ✅ Completed 2026-10-15 on branch `fix/seo-indexing`, merged ff to `main` (`5fdfa31`) and pushed. `astro check` clean (pre-existing Search error only); build against production Strapi passes; all 12 newly listed sitemap URLs return 200 live. No CMS change. User to resubmit the sitemap in Search Console once deployed.
- Files: `frontend/astro.config.mjs`, `frontend/src/config/{site,nav}.config.ts`, `frontend/src/lib/schema.ts`, `frontend/src/layouts/BaseLayout.astro`, `frontend/src/pages/{index,about}.astro`, `frontend/src/pages/news/[slug].astro`, `frontend/public/logo.png` (new), `frontend/src/pages/components.astro` (deleted), this doc.

## What it is
- **Why:** an SEO audit (2026-10-15) found every canonical tag, the sitemap, robots.txt, OG images and JSON-LD pointing at the dead `ekwebsite-mu.vercel.app` — the Vercel Production `SITE_URL` env var held it. The user fixed the env var via the Vercel CLI (the session's permission rules blocked the agent from changing production config) and redeployed; live tags verified. Search Console verified; homepage, /our-programs, /about indexed, the rest requested.
- **Guard:** `astro.config.mjs` and `site.config.ts` now ignore a missing or `*.vercel.app` `SITE_URL` and use `https://empower.org.ki`, so the stale value can't come back. Verified by building with the old value set.
- **Sitemap:** on-request pages (news stories, programme pages, resources, blog posts) were invisible to `@astrojs/sitemap`; `onDemandPages()` lists them from Strapi at build time via `customPages` (every publish rebuilds through the webhook, so new stories land in the sitemap automatically). 404/pillars filtered out.
- **Removed:** the Velocity demo page `/components` (live and indexable) and its starter-nav entry; the starter layouts that only it used are left untouched.
- **Structured data:** WebSite no longer claims a nonexistent `/search` SearchAction; new `NGO` Organization (legal name Digital Kiribati Inc, founded 2024-05-06, address, phone, email, logo, Facebook/LinkedIn) on the homepage and About; `NewsArticle` on each story. `public/logo.png` (1200px PNG from the full-colour logo) backs both — previously `/logo.png` 404'd.
- **About:** real meta description (was "About Us — Empower Kiribati").
- **Not done:** prebuilding news stories to remove the ~3.6 s cold first load — they are on-request pages for the `?lang=kir` toggle, so prebuilding would change behaviour; left for a separate decision. `www.empower.org.ki` still has no certificate — needs the domain added as a redirect in Vercel → Settings → Domains (user action).

---

**Previous:** Landing page restructure — activity first; the Challenge cycle moves to About as "Why we exist"


## Status
- ✅ Completed 2026-10-15 on branch `feature/landing-restructure`, reviewed by the user, merged ff to `main` (`2ea0868`) and pushed. `astro check` clean (pre-existing Search error only), `astro build` passes, Playwright ✓ at 1440/390. **No CMS schema change and no apply-script** — all copy is already in Strapi; the deploy alone changes the live page.
- Files: `frontend/src/pages/index.astro`, `frontend/src/pages/about.astro`, `frontend/src/components/blocks/{ChallengeCycleBlock,NewsBlock}.astro`, `frontend/src/components/blocks/WhyWeExistBlock.astro` (new), `frontend/src/lib/challenge.ts` (new), this doc.

## What it is
- **Why:** the user wants the homepage to read as a live organisation, not a donor argument. An independent analyst review (2026-10-15) found four of five audiences want freshness and programmes within two screens and the ~6.5-screen pinned cycle under the hero taxed everyone; recommended a hybrid keeping a short argument teaser, the one role-attributed quote and its anonymity note. User picked: **Hero → Featured projects → What's new → Track record → Strategic focus → Why-we-exist teaser → partners → quote → Work with us** (Strategic focus placement chosen by the user when it was missing from their list). This supersedes the 2026-10-08 "keep News low" decision and the donor brief's hero → Challenge sequence.
- **Homepage order is fixed in code** (`index.astro` `take()`s each block by component; admin drag-reordering has no effect — previously only marquee/news/challenge were injected and programmes/testimonials swapped). Legacy blocks (challenges/threats/pillars/future/partners) are not in the production zone; if added they render before the close.
- **Teaser (`WhyWeExistBlock`)**: white section, the cycle's own heading + "What holds it in place… / Conditions can be changed." on the left, the closing statement in the dark ek-900 panel on the right with a lime "Read why we exist" → `/about#why-we-exist`. No new copy; reads the homepage `blocks.challenge-cycle` entry.
- **About:** the full pinned cycle is the first section after the About hero (`anchorId="why-we-exist"`, eyebrow overridden to "Why we exist"), copy via new `src/lib/challenge.ts` `fetchChallengeCycle()` from the homepage entry (single source). The mission/vision duet's eyebrow "Why we exist" → **"What we stand for"** (avoid two sections of the same name); "Our story" gains a top hairline (two white sections now meet). `ChallengeCycleBlock` gained `anchorId`/`eyebrowOverride` props and its scroll script finds `.ek-ch` instead of the hard-coded id.
- **Backgrounds:** dark hero → mist Featured → **white** What's new (was mist) → dark Track record → mist Strategic focus → white teaser → white marquee (hairline) → paper quote → dark close.
- **Not changed:** the homepage pull quote + anonymity note stay (analyst: the only place the consent posture is stated); programme pages already show their own testimonials. Hero "Latest" line stays. Recommended follow-ups (owner side): a steady news cadence (monthly or better), replacing the placeholder story photos, and telling the donor-brief authors the cycle moved.
- **Gotcha:** the running local Strapi regenerated `backend/types/generated/components.d.ts` without the challenge-cycle types (dev-server type generation can lag schema files) — restored from git; don't commit that drift.

---

**Previous:** Landing-page copy made permanent CMS content (the hard-coded Challenge cycle and every fallback string become editable Strapi fields, seeded on local and live)

## Status
- ✅ Completed 2026-10-08 on branch `feature/cms-landing-content`, merged ff to `main` (`025ef81`) and pushed. **Rolled out 2026-10-08:** all three scripts run against production (`apply-landing-content.js` → 2 repairs + fills + 3 inserted blocks + SEO + 13 Global fields; `apply-news-nav.js` → navbar News; `apply-news-items.js` → 3 stories + placeholder photo, published). The REST PUTs published directly. The publish webhook rebuilt Vercel in ~40 s; **live on empower.org.ki** and verified: What's new section, hero Latest line, News nav, Work-with-us close copy, Featured projects heading, 9 CMS challenge steps, footer legal line, title no longer doubled. Gotcha: the first token the user pasted 401'd on both live and local — a Transfer token looks identical to an API token (256 hex); only Settings → API Tokens → Full access works for the scripts.
- Files: `backend/src/components/blocks/challenge-cycle.json` + `shared/challenge-step.json` (new), `blocks/hero.json` (+photo, photoLabel), `blocks/impact.json` (+voyageStart/voyageEnd), homepage schema (+`blocks.challenge-cycle` in the zone, +seoTitle/seoDescription), generated types, `backend/apply-landing-content.js` (new); `frontend/src/components/blocks/{ChallengeCycleBlock,HeroBlock,ImpactBlock}.astro`, `frontend/src/pages/index.astro`, this doc.

## What it is
- **Why:** the user noticed the Challenge section (and other copy) is not in Strapi. Audit (local DB = transfer of production): the Challenge cycle was pure constants; hero/impact/programmes/testimonials/close/marquee/news/header/footer all render CMS fields *with* code fallbacks; and several earlier rollout scripts (`apply-editable-globals.js`, `apply-featured-projects.js`) **never ran on production**, so live still shows the stale v3 close copy ("Rome is not built in a day" / "Get in touch") and the "What we are running now" heading, and every Global contact/footer field is empty (fallbacks render).
- **Schema:** `blocks.challenge-cycle` (eyebrow, title, repeatable `shared.challenge-step` {text}, closeLead, closeConditions, closeHighlight, closeStatement); hero `photo` (media) + `photoLabel`; impact `voyageStart`/`voyageEnd`; homepage `seoTitle`/`seoDescription`.
- **Frontend:** `ChallengeCycleBlock` takes `block` (CMS entry spliced out in `index.astro` and injected under the hero, marquee pattern); the step count drives `--ek-steps` so the pinned-stage height follows the number of steps; brief copy stays as fallback. Hero title now parses `*text*` into the lime `<em>` (CloseBlock pattern) so a CMS title keeps the emphasis; CMS `photo` renders as a plain eager `<img>` (bundled graded `<Image>` stays the fallback — **user decision: field added, photo not uploaded**); photo chip from `photoLabel`. Impact voyage labels from CMS. Homepage `<Layout>` title/description from `seoTitle`/`seoDescription`. Populate retries without the two newest block keys on a 400 (pre-schema-deploy window).
- **`backend/apply-landing-content.js`** (idempotent, fill-where-unset): seeds every unset field on the existing blocks with today's rendered copy, inserts challenge-cycle / partner-marquee / news entries, seeds SEO + Global (contact, footer, socials, headerCta, nav where unset). Two **repairs guarded by exact legacy text** (user-approved): close copy → Work-with-us brief copy while the title is "Rome is not built in a day"; programmes title → "Featured projects" while it is "What we are running now". Photos deliberately not uploaded (hero + Strategic-focus cards keep the graded bundled images until an editor replaces them).
- **SEO title fix:** the SEO layout appends " — Empower Kiribati" itself, so the old hard-coded title rendered "Empower Kiribati — Thriving, resilient futures — Empower Kiribati" (pre-existing, visible in the committed dist). The seed and the code fallback are now "Thriving, resilient futures"; the script repairs the doubled form while it reads exactly so.
- **Verified locally:** script run 1 seeded everything (two repairs, hero/impact/close fills, three inserted blocks, SEO, 13 Global fields), run 2 "nothing to change"; `astro check` clean (pre-existing hints only); `astro build` passes; Playwright: pinned Challenge stage enhanced with 9 CMS steps and step 5 current at mid-scroll, close renders the Work-with-us copy + route cards. **Gotcha:** a long compound shell (heredoc edit + token mint + two node runs) hung the first node run before its first request — run the scripts as separate commands with a `perl -e 'alarm 60; exec @ARGV'` watchdog (`timeout` is not on macOS).
- **Left in code on purpose (UI chrome, not content):** "Keep scrolling", "Step N of M", "Latest", "Read more", "Email/Phone/Office" row labels, "All rights reserved", menu/search labels; Strategic-focus card icons (recolouring SVGs); unrendered schema leftovers (hero `heritage`, impact `outcomes`/`photos`/`badge`, what-we-do item descriptions, programmes `items`).

## Rollout
1. Local: schema hot-loads in `strapi develop`; run `node backend/apply-landing-content.js` (local token), review at http://localhost:4321.
2. Merge + push → Strapi Cloud schema deploy (~15 min) → `STRAPI_URL=<cloud> STRAPI_API_TOKEN=xxx node backend/apply-landing-content.js`, then `apply-news-nav.js` and `apply-news-items.js` (all pending), publish Homepage/Global if left as drafts, delete the token.

---

**Previous:** News section — homepage "What's new" + hero "Latest" line, `/news` index, slugged news URLs, News nav link

## Status
- ✅ Completed 2026-10-08 on branch `feature/news-section`, merged ff to `main` (`3eedbc5`) and pushed. **Rolled out 2026-10-08** together with the CMS landing-content feature (see above): News nav link and the three stories are live on empower.org.ki. Frontend `astro build` passes against production (zero news there, so the build only shows Astro's "collection news is empty" notice — gone with the first entry); `astro check` clean apart from the pre-existing pagefind-types error in `Search.astro`. Verified in Playwright at 1440 and 390 against a throwaway proxy that appended three fake entries to production's `/api/news-updates`: 26/26 checks (hero line → derived slug, section order marquee → news → pull quote, three cards, `/news` grid, nav + footer links, detail + back link, documentId 301, derived slug 200, unknown slug 404, `?lang=kir` fallback). **Backend `node_modules` is absent in this checkout, so the backend type-check was not run** — the three JSON schemas parse and the generated types were hand-updated in the usual shape. `frontend/dist` was restored to HEAD after the test builds (regenerate at rollout as usual). Awaiting user local review, then commit + merge + push, then `backend/apply-news-nav.js` against production.
- **Found, fixed on this page only:** `Astro.rewrite('/404')` from an on-demand route is a *forbidden rewrite* (the 404 page is prerendered) — it 500s in dev **and on production** (`/our-programs/does-not-exist`, `/blog/does-not-exist` and the old `/news/...` all return 500 live). `news/[slug].astro` now returns `new Response(null, { status: 404 })`, which Astro answers with the prerendered 404 page. The same one-line fix is needed in `our-programs/[slug]`, `blog/[id]`, `resources/[id]`, `events/[id]`, `our-partners/[id]` — flagged, not changed (out of scope).
- **Gotchas this session:** (1) a `truncate` (nowrap) flex item inside a grid cell widens the whole column past the viewport unless the cell has `min-w-0` — the hero's text column now has it. (2) The dev server broadcasts its error overlay over HMR to *every* open page, so a curl of a bad URL on one route corrupts a Playwright screenshot of another; take captures before probing error paths. (3) No `pnpm` on this machine — `COREPACK_ENABLE_DOWNLOAD_PROMPT=0 corepack pnpm@10 install --frozen-lockfile` works; the installed `@playwright/test` wants headless-shell 1208 but only 1243 is cached — pass `executablePath` to the cached binary rather than downloading.
- Files: `backend/src/api/news-update/.../schema.json` (slug), `backend/src/components/blocks/news.json` (new), `backend/src/api/homepage/.../schema.json` (zone), `backend/types/generated/{components,contentTypes}.d.ts`, `backend/apply-news-nav.js` (new); `frontend/src/lib/news.ts` (new), `frontend/src/components/news/NewsCard.astro` (new), `frontend/src/components/blocks/NewsBlock.astro` (new), `frontend/src/pages/news/index.astro` (new), `frontend/src/pages/news/[slug].astro` (renamed from `[id].astro`), `frontend/src/pages/index.astro`, `frontend/src/components/blocks/HeroBlock.astro`, `frontend/src/components/empower/{Header,Footer}.astro`, `frontend/src/content.config.ts`, this doc.

## What it is
- **Why:** nothing on the homepage changed when something happened, so a returning visitor could not tell the site was alive. The existing `news-update` collection (title / summary / richtext content / date / photo, D&P, localized, Public read already seeded, already in the dev fingerprint list) is reused; it is **not** merged into Blog (that stays a later cleanup) and no new collection was built.
- **Strapi:** `news-update` gains `slug` (uid from title, optional — pre-existing entries have none and the frontend derives one from the title, the programmes pattern). New `blocks.news` component (eyebrow/title/description/buttonText/buttonLink) added to the homepage dynamic zone — it supplies **copy only**; position is fixed by the frontend (the partner-marquee pattern). Generated types hand-updated.
- **Homepage:** `HeroBlock` renders a one-line glass pill under the buttons — lime dot · "Latest" · title (truncated) · short date · arrow — linking to the newest entry (`data-reveal-delay=320`, hidden until news exists). New `NewsBlock` ("What's new", `bg-ek-mist`) with the three newest entries as `NewsCard`s + "All news" pill, injected in `index.astro` directly after `PartnerMarqueeBlock` (any CMS `blocks.news` entry is spliced out for its copy, as the marquee is); renders nothing when there is no news. Rhythm: mist Featured projects → white marquee → **mist What's new** → paper pull quote → dark close. The homepage populate now tries the query with `blocks.news` first and retries with the previous key list on a 400, so the Vercel deploy that lands before the Strapi Cloud schema keeps its CMS copy instead of dropping to defaults.
- **`/news`:** prerendered index (PageHeader "News and updates", 1/2/3-column `NewsCard` grid, "No news yet." empty state). Card: white rounded-3xl, 16:10 photo (mist fill with the leaf glyph when none), condensed olive date, serif title, `line-clamp-3` summary, "Read more" arrow, stretched link.
- **`/news/[slug]`** (renamed from `[id]`, still SSR for `?lang=kir`): resolves the slug against the build-time `news` collection, then fetches the localized entry by `documentId` as before; an old `/news/<documentId>` link 301s to the slug URL; unknown → 404 rewrite. Back link now goes to `/news`. Dates are formatted `en-GB` in UTC via `src/lib/news.ts` (`formatNewsDate`, `byNewest`, `newsHref`) so a Vercel region west of Greenwich cannot shift a date-only field back a day.
- **Nav:** Header defaults become Our Work · **News** · Resources · Blog · About; Footer "Learn" column gains News before Blog. Production stores its own `navbarLinks`/`footerColumns`, so the defaults never surface there — `backend/apply-news-nav.js` (idempotent: inserts `/news` after Our Work and before Blog in Learn, PUTs the full arrays, reports "already present" on re-run) does it; an admin edit is the alternative.
- **Placement reviewed and kept (user decision 2026-10-08):** asked whether the section should move higher. Options weighed: after Track record (white bg, gains ~3 screens), directly under the hero (breaks the brief's hero → Challenge sequence), or a richer multi-item hero list. Kept as is because the hero "Latest" line already does the first-screen job and the landing is a donor argument (problem → response → proof → work → partners → voices → CTA) in which news is evidence, not a step. Revisit with the richer-hero option if one line proves too quiet.
- **Content:** `backend/apply-news-items.js` (idempotent, REST + token) seeds the first three stories from `~/Downloads/empower-kiribati-news-items-oct-2026.md` (Irish Aid / ABM campaign, UUTI sessions, Empowering Communities workshops) — copy verbatim minus the "Tarawa, <month>" datelines, shortened slugs, **day-of-month is a placeholder** (source gives months only: 2026-10-07 / 2026-09-30 / 2026-07-31), and every entry gets the shared placeholder photo `backend/src/seed/assets/news-placeholder.jpg` (mist + leaf + "PHOTO TO COME", uploaded once, looked up by name) to replace per entry in the admin. A plain REST POST publishes immediately on this Strapi, so the entries go live on creation. Ran against local ✓ (3 created, re-run skips all 3); **run against production after the schema deploy** with a fresh token. In the admin the slug fills itself from the title; existing entries get one on their next save.
- **Local environment (this checkout had no deps, `.env`s or DB):** backend installed with `npm install --package-lock=false` (the tracked lockfile is out of sync with package.json — zod 3 vs 4, picomatch — pre-existing), `backend/.env` generated, `frontend/.env` → `STRAPI_URL=http://localhost:1337`. Live content pulled with `strapi transfer --from <cloud>/admin --from-token <pull token>` (671 items incl. 48 media + config) — **gotchas:** transfer refuses mismatched schemas, so the news schema files were stashed during the pull and restored after (Strapi migrated the column on restart); the transfer also brings the production **webhooks** (Vercel deploy hook + a Make.com "broadcaster" on `entry.publish`) enabled — disabled locally via `update strapi_webhooks set enabled = 0` so local publishes cannot rebuild or broadcast from the live site. The admin's Create API Token form threw `Cannot read properties of undefined (reading 'invalidatesTags')` (admin UI bug, server log clean) — worked around by inserting a temporary `strapi_api_tokens` row with `createHmac('sha512', API_TOKEN_SALT).update(key).digest('hex')` as `access_key`, kind `content-api`, type `full-access`, then deleting it after the run.

## Rollout
1. Local review: start local Strapi (schema loads), publish two or three News Updates (one without a photo), `STRAPI_URL=http://localhost:1337 npm run dev`; optionally `node backend/apply-news-nav.js` locally.
2. Merge + push → Vercel builds (section/line hidden until news exists; News nav link only via defaults until step 3), Strapi Cloud deploys the schema (~15 min).
3. `STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node backend/apply-news-nav.js` (fresh token, delete after) or add the two links in the admin; publish Global → webhook rebuilds Vercel.

---

**Previous:** Resource article "How to make a budget for your proposal" + wide-table handling

## Status
- 🚧 In progress on branch `feature/budget-article` (branched from `main`; the unmerged `feature/wee-programme` working-tree changes are carried along uncommitted and are NOT part of this feature — stage only the four files below). Backend type-check and frontend build pass; verified in Playwright at 1440px and 390px. Awaiting user review, then commit + merge + push. **No apply-script needed** — the article ships through the idempotent bootstrap seed, so the Strapi Cloud deploy creates and publishes it and the publish webhook rebuilds Vercel.
- Files: `backend/src/seed/grants-articles.ts`, `frontend/src/pages/resources/articles/[slug].astro`, this doc.

## What it is
- **Article:** third entry in `GRANT_ARTICLES`, source `~/Downloads/how-to-make-a-budget-for-your-proposal.md`. Slug `how-to-make-a-budget-for-your-proposal`, 9-minute read, reviewed 2026-09, tags `grants` / `budgeting` / `writing your application` / `applying` / `community groups` (stage `applying` is new to the collection, so related-articles falls to the shared topic tag and both existing articles surface).
- **Copy is the author's, with formatting added** (the ask was explicitly for clearer presentation): the opening three sentences became the bold standfirst; the "one example all the way through" line became a callout, as did the prices caveat and the outer-island note; the 17-term glossary was grouped under five h3 subheadings so it is scannable and reachable from the outline; "How to build the budget" became five numbered step headings over the author's own prose; the three final checks became a bulleted list; a small five-column table was added after the budget-line glossary showing the cement line as one worked row (no new numbers, all four values are the author's).
- **The big table was split in two** — line items in one table, the totals in a second "What it comes to" table — because the original's five summary rows had five empty leading cells each. Every number and label is unchanged. Money and quantity columns use GFM right-alignment.
- **Two source fixes:** the mojibake multiplication signs (`4 Ã 18`) are now `4 × 18`, and "Ask the plumber what he charges" is "what they charge".
- **Wide-table handling in `[slug].astro`** (general, not article-specific): the table post-processor now counts header cells; six or more columns gets `data-wide` on the wrapper, a `min-width: 40rem` so cells never crush, and a condensed "Scroll sideways to see every column" hint rendered *outside* the scroll container (inside, it scrolled away with the table) and hidden from 48rem. Also: `marked` writes GFM alignment as the legacy `align` attribute, which the stylesheet's `text-align: left` silently outranked — added `th[align]`/`td[align]` rules, so right-aligned columns finally align; right-aligned cells are `white-space: nowrap` and tables are `tabular-nums` so money lines up; last row loses its border.
- **Scroll-spy hardening:** the outline now picks the active section from `getBoundingClientRect().top` rather than `offsetTop` vs `scrollY`, and re-runs on `load` and `document.fonts.ready`, so a late reflow cannot leave the highlight stale. This was robustness, not a live bug.
- **Gotcha (cost me a detour):** the site sets `scroll-behavior: smooth` globally, so a Playwright `scrollIntoView()` returns while the page is still travelling and the scroll-spy assertion reads a mid-flight position — it looked exactly like an off-by-one highlight bug. Use `scrollIntoView({ behavior: 'instant' })` in tests.
- **Flagged, not changed:** the closing line promises "Our next resource, **How to report back to your funder**", which does not exist yet. Left verbatim.

## Rollout
1. Review, merge + push.
2. Strapi Cloud restarts → the seed creates and publishes the article → publish webhook rebuilds Vercel. Nothing to run by hand. Expect roughly fifteen minutes for the Strapi build before the page can exist.

---

**Previous:** Resource article "How to prepare your grant application" + "On this page" outline for long articles

## Status
- ✅ Completed 2026-09-04 on branch `feature/grant-application-guide`, merged ff to `main` (`b1460cb`) and pushed; **live on empower.org.ki**. The Strapi Cloud restart took roughly fifteen minutes, during which Vercel had already deployed the outline but the article itself could not exist yet — the page 404'd until the seed ran and its publish webhook fired the second Vercel build. **No apply-script was needed:** the article ships through the idempotent bootstrap seed, so the Strapi Cloud deploy creates and publishes it (its publish webhook then rebuilds Vercel).

## What it is
- **Article:** the second entry in `backend/src/seed/grants-articles.ts` `GRANT_ARTICLES` — source `~/Downloads/how-to-prepare-your-grant-application.md`, copy verbatim apart from formatting: the `# ` title became the `title` field, the bold audience line is the standfirst, the mid-document `---` rules were dropped (the page's `hr ~ p` rule would otherwise mute every paragraph after the first rule), the checklist's bold group labels became `###` headings (a whole-bold paragraph would render as a pull-question card), and the "keep a folder" paragraph became a `> **A good habit**` callout. Sign-off mirrors the first article but says "in Kiribati" rather than "across Kiribati" (donor-review flagged phrasing). Slug `how-to-prepare-your-grant-application`, 12-minute read, last reviewed 2026-09, tags `grants` / `writing your application` / `documents` / `getting ready` / `community groups` (all from the closed vocabulary; stage tag `getting ready` because the guide's frame is assembling everything before a round opens).
- **Outline ("On this page"):** new `frontend/src/lib/article-toc.ts` `buildArticleToc()` stamps slug ids on every h2/h3 in the rendered body (marked v18 emits none) and returns the nested outline; new `frontend/src/components/resources/ArticleToc.astro` renders it. `resources/articles/[slug].astro` shows it whenever an article has 4+ headings (so the first article gets it too): a collapsible `<details>` panel above the body under lg, and from lg a `15rem` sticky left rail (`top-28`, clears the floating navbar) beside the unchanged `max-w-3xl` article column. A ~1 KB page script (listeners bound once at module scope, lists re-collected on `astro:page-load`) marks the section under the navbar with `.is-active` + `aria-current` on both copies; nothing is active above the first heading, the last item is active at page bottom. Headings gained `scroll-margin-top: 7rem`; `h3` styling added to `.article-body` (was unstyled — the first article has no h3s).
- **Gotcha:** headless-Chrome `--screenshot` of a `#hash` URL on this site comes back blank (reveal transitions don't play in non-visible tabs); Playwright (already in `frontend/node_modules`) renders it correctly — use that for scrolled-state checks.
- **Verification without local Strapi:** built with `STRAPI_URL` pointed at a throwaway proxy that appended the seed article to production's `/api/articles` response — `frontend/dist` was regenerated from that build, so it already contains the new page; regenerate against production after the Strapi Cloud deploy before the usual `chore(build)` commit.

## Rollout
1. User local review (start local Strapi → bootstrap seeds the article locally; `STRAPI_URL=http://localhost:1337 npm run dev`), merge + push.
2. Strapi Cloud restarts → seed creates + publishes the article → publish webhook rebuilds Vercel. Nothing to run by hand.

---

**Previous (still unmerged, branch `feature/wee-programme`):** Women Economic Empowerment Framework programme page — upload as DRAFT per `~/Downloads/WEE-UPLOAD-INSTRUCTIONS.md` + `womens-economic-empowerment-content.md`

## Status
- 🚧 In progress on branch `feature/wee-programme`. Backend + frontend builds pass. Awaiting user local review, then merge → Strapi Cloud schema deploy → run `backend/apply-wee-programme.js` against production (fresh token). **The entry is created as a DRAFT and must not be published until every `[CONFIRM]` marker in its body is resolved** — the outstanding list lives in section 5 of the upload instructions file.

## What it is
- The national MWYSSA consultation Empower Kiribati facilitated (designed, facilitated, analysed, reported — never built/developed/trained; the framework is the ministry's and is *in development* throughout). Roughly half the copy is final; the other half is `[CONFIRM]` gaps kept as inline markers in the draft body so nobody mistakes it for finished.
- **Stack items from the upload doc, resolved:** the collection is `project` (REST `/api/projects`, displayName "Programme"); there is no separate long-body field — by production convention the richtext `description` IS the body (opening line doubles as the listing excerpt, so the doc's "subtitle" is the body's first line); tables aren't needed (partners map to `partner_links`, the participant list is a bullet list).
- **Strapi:** Programme gains `what_it_is_not` (richtext, localized) — the doc insists this be a real field, not body copy, so the claim is checkable across programmes. `shared.programme-partner` `partner_role` enum gains `government` (user decision: MWYSSA's per-programme role is government, since "convened" had no enum value). Generated types hand-updated.
- **Frontend:** `programme-partners.ts` role type + `ROLE_GROUP_LABELS` gain `government` → **"Convened by"**; detail page renders that group first (Convened by → Funded by → Delivered with → legacy roleless), renders `what_it_is_not` as an ek-paper "Our role / What we did, and what we did not" panel between the description grid and Objectives, and threads the field through the i18n fallback; content.config schema widened.
- **`backend/apply-wee-programme.js`** (idempotent): creates the WEE entry as a **draft only** (POST with `?status=draft` — **gotcha:** a plain REST POST on this Strapi publishes immediately, verified locally) — title "Women Economic Empowerment Framework" (ministry's name: no "Women's", no "Programme"), body in `description` with `[CONFIRM]` markers, `what_it_is_not` filled, `project_status: completed`, `location: "South Tarawa"`, strategy → Building Partnership for Impact (user decision), `partner_links` MWYSSA/government + Caritas/funder. Also flips Caritas `consent_to_name` → true (user-approved; it was false, so contrary to the upload doc Caritas was NOT in the landing marquee, which filters `role ∈ {funder, government}` AND consent). Skips creation if a WEE entry exists as draft or published; 400s with a clear message pre-schema-deploy.
- **Slug note:** slugs are title-derived at build time → `women-economic-empowerment-framework`, not the doc's `womens-economic-empowerment`. No redirect needed — no links exist yet.
- **The nineteen organisations are NOT entered** — every name is `[CONFIRM]` (full names/spellings; AMAK, RAB, SDA must not publish as bare acronyms). Open design question flagged to the user before they're created: partner records would keep them out of the marquee (no funder/government role) but would list them on /our-partners as if they were partners; the planned Phase-2 people-and-partners type may be the right home instead. Each needs `consent_to_name: true`, and if one can't be named the count in the copy changes too.
- **Editorial rules honoured:** facilitator-not-owner verbs, no amounts, quotes by role+month only ("a participant · [month] 2026" — narrower attribution is near-identifying when nineteen orgs are named), South Tarawa never "across Kiribati", no donate button, no staff names, no em dashes, close copy uses the landing "Work with us" vocabulary.

## Rollout
1. User local review (local Strapi picks up the schema; optionally run the script locally), merge + push → Strapi Cloud deploys schema, Vercel builds (draft renders nothing until published, so the live site is unchanged).
2. `STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node backend/apply-wee-programme.js` (fresh token, delete after use).
3. Resolve the `[CONFIRM]` items in the admin (blocking list: the committee report, the nineteen names, orgs-vs-participants, twenty minutes on method), then publish — publish triggers the Vercel rebuild.

---

**Previous:** Per-programme partner roles — multiple partners on a programme, distinguished as funder vs co-implementer

## Status
- ✅ Completed 2026-08-27 on branch `feature/partner-roles`, verified locally by the user, merged to `main` and pushed (`bff18de`). **Rollout still pending:** after the Strapi Cloud schema deploy, run `backend/apply-partner-roles.js` against production (fresh token, delete after use), then set the real roles in the admin (e.g. add Ministry of Education as co-implementer on American Corner). Until the script runs, the site renders the legacy roleless "In partnership with" list — nothing breaks.

## What it is
- A programme can already hold many partners via the `partners` M2M, but nothing distinguishes a funder from a co-host (e.g. American Corner is funded via American Spaces but co-delivered with the Ministry of Education). Strapi M2M relations can't carry per-link attributes, so the role lives on a new repeatable component.
- **Strapi:** new `shared.programme-partner` component (`partner` oneToOne → partner, `partner_role` enum `funder / co_implementer`, required, default funder); Programme gains `partner_links` (repeatable, shared across locales). The legacy `partners` M2M is kept this phase as the migration source and pre-deploy fallback (removal is a later cleanup, same pattern as `pillars`). Note: the *partner-level* `role` enum (funder/government/civil_society/community) is a different axis — organisation kind, not per-programme role — and is untouched. Generated types hand-updated as usual.
- **`backend/apply-partner-roles.js`:** idempotent migration — copies each programme's M2M partners into `partner_links` with role `funder` (skips programmes that already have links, so admin edits are never clobbered); roles then adjusted per programme in the admin. 400s with a clear message pre-schema-deploy.
- **Frontend:** projects loader now deep-populates `populate[partner_links][populate][partner]=true` (explicit key list replaces `populate=*`), falling back to `populate=*` while production runs the old schema. New `src/lib/programme-partners.ts`: `programmePartners()` (partner_links preferred, deduped; legacy M2M as roleless fallback) and `programmeHasPartner()` (either source). Programme detail page renders partners grouped under "Funded by" / "Delivered with" (roleless legacy entries keep "In partnership with"); /our-programs card chips and both /our-partners pages (project lists, per-card counts, joint-projects stat) resolve from the programme side so partners attached only through the component still surface.
- **Admin flow for the American Corner case:** create a Ministry of Education partner entry, then on the programme add a partner_links row → Ministry of Education / co_implementer (American Spaces row stays funder).

## Rollout
1. Local review (above), merge + push → Strapi Cloud deploys schema, Vercel builds (fallback keeps current behaviour until then).
2. `STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node backend/apply-partner-roles.js` (fresh token, delete after use).
3. Adjust roles + add co-implementers (e.g. Ministry of Education) in the production admin; publish triggers the Vercel rebuild.

---

**Previous:** CMS-editable footer + homepage — move all hardcoded footer/contact/nav content into Strapi

## Status
- ✅ Completed 2026-08-27 on branch `feature/cms-editable-footer-contact`, merged to `main` and pushed (see History). **Rollout still pending:** run `backend/apply-editable-globals.js` against production (fresh token) after the Strapi Cloud schema deploy — until then the live homepage close section renders the stale v3 "Bwabwai" copy, because CloseBlock honours its CMS fields again and production still stores the old close. The script two-stages itself: run pre-deploy it fixes the five legacy close fields; run post-deploy it seeds routes/contact/global fields (only where unset).

## What it is
- Audit found the footer consumed **zero** CMS fields (nav columns, blurb, socials, email/phone/address, legal line, tagline all hardcoded), CloseBlock ignored its `blocks.close` fields and hardcoded its own contact details (a *different* email from the footer), and the header's Contact pill + floating-mode logos were hardcoded.
- **Global single type** gains (all optional, current copy kept as frontend fallbacks): `generalEmail` (footer, externalaffairs@) and `partnershipEmail` (CTA, partnership@) as two separate fields (user-confirmed), `phone`, `footerAddress` (multiline text → `<br>`), `officeLine`, `utcNote`, `footerBlurb`, `footerContactHeading`, `footerColumns` (new `shared.link-column`: heading + repeatable `shared.link`), `socialLinks` (repeatable `shared.link`; icon keyword-matched from url/label — facebook/linkedin/youtube/instagram, globe fallback), `legalLine`, `footerTagline`, `headerCta` (single `shared.link`), `logoWhite` (media, for dark surfaces).
- **`blocks.close`** gains `routes` (new `shared.route-card`: label/title/body), `contactHeading`, `contactText`. CloseBlock now renders eyebrow/title/description/buttonText/buttonLink again; `*text*` in the title renders as the lime `<em>` (so the locked heading survives as a CMS string); unset buttonLink derives `mailto:` from `partnershipEmail`. Contact rows (email/phone/office/UTC note) come from Global so one edit updates footer + CTA together.
- **Frontend plumbing:** new `src/lib/global.ts` `fetchGlobal()` (deep populate for nested `footerColumns→links`, falls back to `populate=*` while production schema lags — the deep keys 400 pre-deploy); `Layout.astro` uses it and threads props to Header (`cta`, `logoWhite`) and Footer (`global`, `logoWhite`); `index.astro` fetches global for CloseBlock's contact prop. Homepage POPULATE unchanged — `blocks.close` `populate=*` reaches `routes` (scalars only, one level). `types/global.ts` extended + shared `telHref()`.
- **Header:** Contact pill (desktop + mobile) label/url from `headerCta`; floating mode's dark-state logo uses CMS `logoWhite` and the scrolled state uses CMS `logo` (both fall back to bundled — previously floating mode ignored CMS entirely because a colour upload would vanish on dark; the dedicated white field resolves that).
- **Deliberately still locked** (user-confirmed scope): ChallengeCycleBlock's nine steps + close copy (donor brief), WhatWeDo card icons/descriptions, Impact voyage labels/outcomes/photos, the programmes/testimonials order swap.
- `backend/apply-editable-globals.js`: (1) overwrites the stale v3 close fields with the Work-with-us copy + seeds the three route cards (deliberate overwrite — the stale copy must go); (2) seeds the new Global fields **only where unset** (idempotent, never clobbers admin edits). Handles pre-schema-deploy 400s gracefully on both steps.
- Generated types hand-updated (`backend/types/generated/{components,contentTypes}.d.ts`) — Strapi regenerates identically on dev start.

## Rollout
1. Local review: start local Strapi (schema loads), run `node backend/apply-editable-globals.js` (local), review with `STRAPI_URL=http://localhost:1337 npm run dev`.
2. Optionally run the script against production pre-push (fresh token) to purge the stale close copy early.
3. Merge + push → Strapi Cloud deploys schema, Vercel builds.
4. Re-run `STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node backend/apply-editable-globals.js` — seeds routes/contact/global; the publish webhook triggers the final Vercel rebuild. Delete the token after use.

---

**Previous:** "Work with us" CTA section — replace the landing close block (per `~/Downloads/THE-CTA-SECTION.md`)

## Status
- ✅ Completed 2026-08-26 on branch `feature/cta-section`, merged to `main` and pushed (see History). No production apply-script needed — the block renders from locked constants, CMS `blocks.close` fields are ignored.

## What it is
- `CloseBlock.astro` rewritten wholesale: the white "Bwabwai is not grown in a day" close becomes a dark-teal "Work with us" section — same gradient family as the Track record section (`radial 900×500 at 80% 0% rgba(42,128,137,.5)` over `linear-gradient(200deg, ek-800, ek-900 70%)`).
- Copy is verbatim from the brief and locked (British spelling, no em dashes; "we will tell you plainly if we are not the right partner for it" must not be shortened). The brief's reference file (`empower-landing-v3.html`) predates this section — the copy in Downloads still has the old close — so the markup was built fresh in the ek Tailwind vocabulary from the brief's spec.
- Structure: head (eyebrow "Work with us", heading "Back work that is *already happening*" with the em in `text-ek-lime-bright not-italic` per hero convention, lead paragraph) → three routes (glass cards, funders first: Fund a programme / Deliver with us / Bring us to your people, each with an uppercase audience label above the heading) → contact block under a `border-ek-lime/[0.22]` separator (left: "Talk to us directly" + lime "Start a conversation" mailto pill; right: Email/Phone/Office rows as mailto/tel links + UTC+12 note).
- Rules honoured: no donate button, no staff names/photos, nothing behind interaction, three separate `data-reveal`s (head, routes, foot), reduced motion respected via the existing Motion.astro treatment.
- CMS: the `blocks.close` component stays in the dynamic zone and still triggers this block, but its stored eyebrow/title/description/button fields are **no longer rendered** — copy is locked and the heading needs an `<em>` a plain CMS string can't carry. `CloseBlockData` interface kept so `index.astro` compiles.
- **Footer re-homed in the ek palette (site-wide, user request):** the old `bg-slate-900` footer clashed dark-on-dark against the CTA's ek-900. Now `linear-gradient(180deg, ek-900 → #04181b)` so the CTA settles into it seamlessly, with the seam marked by a faint centred lime hairline and the reference's bwabwai-roots SVG (opacity 0.11) growing down from it; all slate/lime-300/teal-300 utilities retinted to ek tokens (#cfe0db / #9fb9b4 body tones, ek-lime-bright accents, white/10 chips + hairlines, "Mauri" in #7fc8d2, condensed column headings).
- **Micro-motion (user request):** route cards reveal individually with a 120 ms stagger and on hover lift −4px, brighten (`bg-white/[0.08]`, `ring-ek-lime/30`, deep shadow) and grow a lime→teal top accent bar from the left; the contact block's lime separator draws itself across on reveal (`.cta-rule` scaleX keyed off `.is-visible`, ImpactBlock pattern, static under no-JS/reduced motion).

---

**Previous:** Featured projects — landing "Our work" block as image cards

## Status
- ✅ Completed 2026-08-26 on branch `feature/featured-projects-cards`, merged to `main` (see History). **Rollout still pending:** run `backend/apply-featured-projects.js` against production (fresh token) or edit the field in admin — until then the live heading stays "What we are running now".

## What it is
- `ProgrammesBlock.astro` heading "What we are running now" → "Featured projects" (sentence case, user-confirmed); text list rows with status pills → photo cards (image + title only, WhatWeDoBlock card language), each linking to its project page at `/our-programs/[slug]`; "All our work" button retained.
- Data (revised at user request): the **4 latest projects** from the build-time `projects` collection (publishedAt/createdAt desc, same sort as /our-programs), `lg:grid-cols-4`. The CMS `items` list is no longer rendered (field kept in the type — still in the CMS payload); the row grows to 4 automatically as project entries are published. Projects without an image get a mist fill. Production currently has only 2 project entries, so 2 cards show for now.
- `backend/apply-featured-projects.js` (fetch-modify-put, idempotent) updates the stored CMS `blocks.programmes` title to "Featured projects" — run against production at rollout with a fresh token (env tokens 401 on production).
- **Order swap (user request):** Featured projects now renders *above* the testimonials pull quote. Enforced in `index.astro` after the CMS fetch (blocks array reordered if testimonials precedes programmes — admin reordering of these two has no effect); defaults fallback swapped to match. Background rhythm preserved by swapping the two sections' colors: ProgrammesBlock `bg-ek-paper`→`bg-ek-mist` (focus ring offset + no-image placeholder adjusted: placeholder mist→white so it doesn't vanish on the mist bg), TestimonialsBlock `bg-ek-mist`→`bg-ek-paper`. Sequence stays dark impact → mist → paper → white close.
- Noted while verifying: the production CMS homepage has **no `blocks.partner-marquee` entry** — the funding-partners marquee only exists in the defaults fallback and is absent from the live homepage. Pre-existing, not caused by this branch.

---

**Previous:** "The Challenge" landing section — nine-step cycle under the hero (per `~/Downloads/THE-CHALLENGE-SECTION.md`)

## Status
- ✅ Completed 2026-08-26 on branch `feature/challenge-cycle-section`, merged to `main` together with the Strategic-focus rewrite of the areas-of-work block (see History).

## What it is
- New `frontend/src/components/blocks/ChallengeCycleBlock.astro`, rendered directly under the hero in `index.astro` (both the CMS-blocks branch and the defaults fallback). Copy is verbatim from the brief and locked — no rewording (fortnight / "can turn into" / "as they always have" / no school fees are deliberate decisions).
- Design: direction A from the brief (user asked for the scroll-pinned style) — a **white** stage (user: must contrast the dark hero and alternate with the mist section below; first dark version scrapped) pins via `position: sticky` for ~6.5 viewport-heights while scroll progress drives which of the nine steps is on stage. On lg+ the section heading moves *inside* the stage as a persistent left column (flow heading is clip-hidden but stays for screen readers; the in-stage copy is aria-hidden), rail sits at 45% between the columns, steps play on the right half — the big-screen real estate is the point. Each step rises in as the previous recedes upward; a left rail of nine numbered nodes fills dot-to-dot with progress (fill is rescaled ×9/8 so the line meets each dot as it lights); a giant serif ghost numeral marks the place; a "keep scrolling" hint fades once the reader moves. ~1.5 KB of rAF-throttled scroll JS in the component, no library. The close is inside the same section (user: one continuous section), pulled up `-15svh` into the stage's empty lower third so it slides in as step nine finishes; on lg the loop glyph lands exactly on the rail's axis (`margin-left: calc(45% - 0.375rem)`). Beats: loop-back glyph at "and starts again", lime highlight on "Conditions can be changed.", then the final statement in a dark ek-900 rounded-3xl panel (teal glow, faint giant loop watermark right, white→lime gradient serif at text-2xl→2.4rem — replaces the earlier oversized full-width headline the user disliked). **Copy change 2026-08-26, user-supplied:** the closing paragraph is now "Kiribati will not be changed from outside. It will be changed by I-Kiribati people with the skills, the systems and the standing to do it. We exist to build all three, and to raise the leaders who will keep building long after us." — supersedes the brief's original third close paragraph; the nine steps and first two close paragraphs remain locked.
- Degradation is progressive **enhancement**: the server-rendered default is a plain readable ordered list ("Step N of 9" labels); `.ek-enhanced` is only added when JS runs and `prefers-reduced-motion` is off, so no-JS and reduced-motion both get the static list. Steps hide via opacity/transform only — screen readers always get the full `<ol>` in document order.
- First iteration (direction B — static spine that fills per-step, zero JS) was built, reviewed in browser, and replaced by A at the user's request same-day.
- Browser-verified on desktop at steps 1/5/8/9 + close via Chrome automation. **Gotcha:** hidden/background Chrome tabs don't play CSS transitions and won't re-layout on window resize — screenshots show stuck mid-transition states that resolve the moment the tab is visible; verify state via JS classes, not pixels, and test mobile on a real visible viewport.
- CMS wiring deferred: not a `blocks.*` component in the Strapi dynamic zone yet (copy is final anyway); section injects after the `blocks.hero` case.

## Open questions for review
- Scroll length per step is 65svh (`.ek-wrap` height `calc(9 * 65svh + 100svh)`) — tune up/down if the cycle feels rushed or laboured, and check the pinned stage on a real phone.
- Whether to eventually move the copy into Strapi as a `blocks.challenge-cycle` component.

---

**Previous (unmerged status below):** Content spine — Strategy → Programme → Activity (Phase 1 of the amended content-structure plan)

## Status
- 🚧 In progress on branch `feature/content-spine`. Build passes; verified against the local backend with example activities. Awaiting user browser review (dev server must run with `STRAPI_URL=http://localhost:1337` — see gotcha below), then merge → deploy → run `backend/apply-spine.js` against production → enter real activities in the admin.

## Source material
- The "Content Structure" artifact (`b4c43e38`) as amended by the approved plan in `~/.claude/plans/please-read-this-and-streamed-blanket.md`: three-level spine, activities as rows not pages, migration map instead of greenfield builds.

## What changed
- **Strapi** (`backend/src/`):
  - `project` displayName → **Programme**; `project_status` enum → `running / completed / planned / agreed_not_started` (legacy `on-going` migrated to `running`); new `strategy` manyToOne → pillar (the deprecated `pillars` M2M is kept this phase so the migration can copy from it — removal is a later cleanup); new `activities` oneToMany.
  - `pillar` displayName → **Strategy** (same four seeded entries; no pages of their own any more).
  - New `activity` collection (D&P off): title, `date`/`end_date`, venue, `island` (default South Tarawa), attendance, **`count_method` enum register/estimate (required)**, `delivered` + `not_delivered_reason` (a cancelled workshop is a row with a reason, not a gap). Public find/findOne seeded in bootstrap.
  - `backend/apply-spine.js` — idempotent data migration (status mapping + strategy from `pillars[0]`); run against local ✓, production pending schema deploy.
- **Frontend** (`frontend/src/`):
  - `/our-programs` rebuilt in the ek aesthetic: programmes **grouped under their strategies** (numbered "Area of work" headings), status pills, honest intro (old boilerplate intro with "across Kiribati's atolls" removed).
  - Detail page moved `/projects/[slug]` → `/our-programs/[slug]` (redirect kept via `astro.config.mjs` `redirects`; `/pillars/*` 301s to `/our-programs` via a catch-all route — Astro redirects can't drop params). Strategy shown as the PageHeader eyebrow; new **Delivery record** section: dated activity rows (venue, attendance with `~` for estimates, cancellations with reason) + derived totals sentence ("N sessions delivered, M attendances recorded, as of <date>") + register/estimate honesty note. i18n machinery untouched (retirement is Phase 4).
  - `src/lib/programme-status.ts` — shared status label/pill mapping (tolerates legacy `on-going` until the production migration runs).
  - `content.config.ts`: projects schema gains `strategy`, `activities`, widened status enum; `activities` added to the dev auto-refresh fingerprint list in `astro.config.mjs` (new activity rows otherwise never trigger a content refresh).
  - Boilerplate config fixed: `site.config.ts` had Velocity demo data (Dallas address, hello@example.com, "across Kiribati" site description) → real contact details + brief-compliant description; `astro.config.mjs` site fallback `example.com` → `empower.org.ki`.

## Gotchas found this session
- `frontend/.env` `STRAPI_URL` points at **production** — dev-server checks of new backend features silently read production data. Override with `STRAPI_URL=http://localhost:1337 npm run dev` when reviewing schema-dependent work.
- `frontend/.env` had `SITE_URL=https://example.com` (fixed locally) and **Vercel's SITE_URL is `https://ekwebsite-mu.vercel.app`** — live canonicals/OG URLs point at the vercel.app domain. Fix in the Vercel dashboard env vars → `https://empower.org.ki` (user action).
- Local example activities (3 rows on American Spaces incl. one cancelled) exist in the local DB only, for review; real data entry happens in production admin.

## Production rollout (after review + merge)
1. Push main → Strapi Cloud deploys spine schema (+ Vercel deploys frontend; redirects keep old URLs alive).
2. `STRAPI_URL=https://determined-strength-17a6de9eef.strapiapp.com STRAPI_API_TOKEN=xxx node backend/apply-spine.js` (mint a fresh token — the one used for landing v3 should be deleted, it was pasted in chat).
3. Enter real activities per programme in the admin; homepage figures stay hand-typed per the landing brief — derived totals appear on programme pages only.

## Next phases (approved plan, not started)
2. People & partners (person type, partner role/consent_to_name). 3. Consent & records (testimonial consent gating, policy type, resource kind). 4. Cleanup (news-update→blog, basic-page→singletons, drop navbarLinks, dead-link build check, retire per-entry i18n once /ki exists). 5. Event/Measurement later.

---

**Previous:** Landing page content v3 — ✅ completed 2026-08-25, live on empower.org.ki (see History).

## History

- 2026-12-30 — **New About photos** (branch `feature/about-team-handicrafts`). The whole team (`about-team-four.jpg`) and two women with shell handicrafts (`about-handicrafts.jpg`) replace the earlier pair, stacked in wide frames because tall ones cut people out. The user confirmed consent. `about-team.jpg`, `about-canoes.jpg` and the `impact-engagement-*` placeholders deleted as unused.

- 2026-12-30 — **Real photos on About and Our Partners** (branch `feature/about-partners-photos`). Team and canoe photos (`about-team.jpg`, `about-canoes.jpg`) on About, clean-up photo (`partners-cleanup.jpg`) on Our Partners, used while Strapi has no image for that page. The user confirmed the people shown are happy to appear.

- 2026-12-30 — **Personal phone number removed** (branch `fix/remove-footer-phone`). Gone from the footer, the Organization structured data and the two Strapi seed scripts. The Global `phone` field stays in Strapi, empty and unrendered.

- 2026-12-28 — **Faster first text on slow connections** (branch `fix/font-loading`). Every page preloaded 13 font files (about 300 KB, italics included) ahead of the stylesheet, so first text took 3.1 s on slow 4G. Font preloads removed; Ubuntu removed (only used by unimported components; `--font-heading` now points at the serif). Partner strip logos are lazy and all load once the strip is within 1600px, which avoids the old mid-strip pop-in. Homepage "Featured projects" cards use Strapi's resized photo copies instead of the 1-2 MB originals. Reveal animations start when the HTML is parsed, not after every image has loaded (`astro:page-load` waits for the window load event); the homepage headline no longer fades in.

- 2026-11-26 — **NZ High Commission and MWYSSA logos replaced** with tightly cropped user-supplied PNGs (`nzhc-logo.png`, `mwyssa-logo.png`, exported at native resolution); `apply-partner-marquee.js` generalised to a `LOGO_REPLACEMENTS` list and re-run on production (only the two new swaps applied). Ministry of Education, American Spaces and US Embassy logos still carry wide margins. Branch `fix/partner-logos`.

- 2026-11-26 — **Partner logo strip fixed**. It scrolls from 2 logos (was 6, so the 4 qualifying partners sat still), repeating the set to avoid gaps; speed 34 s per loop. Production data via `backend/apply-partner-marquee.js` (token from the user): Irish Aid and Oxfam created with cropped logos, VSA logo replaced, US Embassy Suva and American Spaces set to funder, unused duplicate "U.S. Embassy Suva" deleted. 9 partners in the strip. Branch `fix/partner-marquee`.

- 2026-11-26 — **Less "AI design": eyebrows removed, new hero, trimmed sections**. Every `Eyebrow` (small caps + wave glyph) removed site-wide and the component deleted; `PageHeader` lost its `eyebrow` prop; sole section labels became plain serif headings. Hero: eyebrow, "Latest" pill and location chip removed, then restyled as a full-bleed photo under one even `ek-900/70` overlay (no fades), contrast measured against the real photo pixels (all AA). Work-with-us contact strip removed (footer covers it). Impact note removed with the section height kept. CMS fields kept, unrendered. Branch `feature/remove-eyebrows`.

- 2026-11-26 — **Real 404s on detail pages**. `our-programs/[slug]`, `blog/[id]` and `resources/[id]` replaced the forbidden `Astro.rewrite('/404')` (500 live) with `new Response(null, { status: 404 })`, the news page's fix. `events/[id]` and `our-partners/[id]` are prerendered and already 404'd. Same day: CLAUDE.md retitled, project overview committed, four merged branches deleted. Branch `fix/detail-404s`.

- 2026-11-26 — **AI Blueprint adopted**. `npx create-ai-blueprint@latest update` failed (Blueprint was not installed), so it was installed fresh for Claude Code (`--claude --force`; the stale Next.js `AGENTS.md` notice is backed up under `blueprint/.state/backups/`) and `/adopt` was followed from the local skill file: `blueprint/project-plan.md`, `blueprint/build-plan.md` (20 shipped, 9 roadmap items, 3 `TODO (confirm)` left open by the user: WEE page, News vs Blog, news cold-start), `blueprint/context/coding-standards.md` rewritten to the real Astro + Strapi conventions, `AGENTS.md` description + real commands (no test runner, lint not a gate, no Verify). `.gitignore` now tracks `.claude/skills/` (user chose committed visibility). Open: `CLAUDE.md` still titled "Developer Knowledge Hub"; `context/` and `blueprint/` rule sets overlap until consolidated; next step `/overview` after restarting Claude Code. Branch `chore/ai-blueprint`.

- 2026-10-15 — **SEO indexing fixes**. Vercel Production `SITE_URL` held the dead `ekwebsite-mu.vercel.app` (every canonical, sitemap, robots.txt, OG and JSON-LD URL); user replaced it via the Vercel CLI and redeployed. Code: `*.vercel.app`/missing `SITE_URL` now falls back to empower.org.ki; sitemap `customPages` lists on-request news/programme/resource/blog pages from Strapi at build time; NGO Organization JSON-LD on home + About (no fake SearchAction), NewsArticle on stories, `public/logo.png` added; real About description; Velocity `/components` demo page removed. Search Console verified (home, /our-programs, /about indexed; rest requested). Pending user actions: add `www.empower.org.ki` as a redirect domain in Vercel (no certificate yet). Branch `fix/seo-indexing`, merged ff (`5fdfa31`).

- 2026-10-15 — **Landing restructure: activity first, Challenge cycle to About**. Homepage order fixed in code: Hero → Featured projects → What's new (now white) → Track record → Strategic focus → new `WhyWeExistBlock` teaser (cycle heading + highlight + closing statement, links `/about#why-we-exist`) → partners → quote → close. Full pinned cycle opens About (`fetchChallengeCycle()` reads the homepage entry; `ChallengeCycleBlock` gained `anchorId`/`eyebrowOverride`); mission/vision relabelled "What we stand for". Based on an independent analyst review; supersedes the donor brief's hero → Challenge order. No schema change or apply-script. Branch `feature/landing-restructure`, merged ff (`2ea0868`).

- 2026-10-08 — **Landing-page copy made permanent CMS content**. Audit found the Challenge cycle was pure constants and that `apply-editable-globals.js` / `apply-featured-projects.js` had never run on production (live still showed the v3 "Rome is not built in a day" close and "What we are running now"; every Global footer/contact field empty). New `blocks.challenge-cycle` (+`shared.challenge-step`) in the homepage zone, spliced out and injected under the hero (marquee pattern), step count drives `--ek-steps` for the pinned-stage height; hero `photo` + `photoLabel` (field only, bundled graded photo kept — user decision) and `*text*` emphasis parsing for the title; impact `voyageStart`/`voyageEnd`; homepage `seoTitle`/`seoDescription` (title no longer doubles the site name). `backend/apply-landing-content.js` (idempotent, fill-where-unset; guarded repairs for the stale close copy, the projects heading and the doubled SEO title; inserts challenge/marquee/news entries; seeds Global). UI chrome, Strategic-focus icons and unrendered schema leftovers stay in code by design. Run locally ✓ (run 2 no-op), build + Playwright ✓. Branch `feature/cms-landing-content`, merged ff (`025ef81`).

- 2026-10-08 — **News on the landing page + /news index + News nav link**. Reused the existing `news-update` collection (plus a `slug` uid; older entries get a title-derived slug at build time). Hero gains a one-line "Latest" pill linking to the newest entry; a mist "What's new" section with the three newest `NewsCard`s is injected after the partner marquee (`blocks.news` supplies copy only, position fixed in `index.astro`; nothing renders until news exists); new prerendered `/news` index; detail page moved to `/news/[slug]` (documentId links 301, unknown slug now a real 404 — `Astro.rewrite('/404')` from an on-demand route 500s on production for *every* other SSR detail page, flagged); header defaults Our Work · News · Resources · Blog · About, footer Learn gains News. Homepage populate retries without `blocks.news` on a 400 so the pre-schema Vercel build keeps its CMS copy. Scripts: `apply-news-nav.js` (Global arrays) and `apply-news-items.js` (three October-2026 stories from the user's markdown, shared `src/seed/assets/news-placeholder.jpg`, days-of-month are placeholders). Placement reviewed with the user and kept below the fold: the landing is a donor argument and the hero line covers first-screen freshness. Local env rebuilt this session: live content pulled with `strapi transfer` (schema stashed during the pull; transferred Vercel + Make.com webhooks disabled locally), admin token form bug worked around by hashing a temporary token straight into `strapi_api_tokens`. Branch `feature/news-section`, merged ff (`3eedbc5`).

- 2026-08-27 — **Partner marquee restored under Featured projects**. The funding-partners marquee never rendered live — production's CMS dynamic zone has no `blocks.partner-marquee` entry (pre-existing gap, noted during the featured-projects work), so it only existed in the defaults fallback. `index.astro` now injects `PartnerMarqueeBlock` directly after the programmes block (ChallengeCycleBlock pattern): a CMS marquee entry, if ever added, supplies its eyebrow/intro copy but not its position (it's spliced out of the zone); the defaults fallback reordered to match. Background rhythm holds: dark Impact → mist Featured projects → white marquee (existing top hairline) → paper pull quote → dark close. Styling (user request, logos have transparent backgrounds): mist plate tiles removed, logo slots `h-16 w-52`→`h-24 w-56` with logos `max-h-11`→`max-h-20`, track gap `gap-4`→`gap-6` (trailing padding matches the gap so the −50% loop stays seamless); logo-less partners keep the condensed text fallback, now tile-less. Branch `fix/partner-marquee-placement`, merged ff (`ad0db97`).

- 2026-08-27 — **Taro-leaf footer seam, hero heritage paragraph removed, page-header back link stacked**. Three small UI fixes on branch `fix/footer-seam-taro-leaves`. (1) `Footer.astro`: the bwabwai-*roots* seam motif (arcs + verticals + node dots, user disliked) replaced with a garland of nine taro *leaves* traced from the logo — heart blades with midrib + radiating veins hanging from short stems off the kept lime hairline, a larger trio centred echoing the logo, smaller leaves tapering outward; drawn as a `<defs>` leaf reused via `<use>` with `vector-effect="non-scaling-stroke"`, and the layer is now a fixed 1920px-wide centred strip (`left-1/2 -translate-x-1/2`, no more `preserveAspectRatio="none"`) so leaves never stretch — wide screens show bare hairline at the edges, narrow screens crop symmetrically. (2) `HeroBlock.astro`: the olive-bordered "Te bwabwai has supported I-Kiribati livelihoods…" paragraph removed — the user will elaborate the bwabwai narrative on the About page instead; the CMS `heritage` field stays in the schema/payload (production still stores it) but is never rendered, noted in the interface; the lede takes over the `mb-9` spacing, buttons' reveal delay 300→240. (3) `PageHeader.astro`: the "← Back…" anchor and the Eyebrow are both inline-flex, so pages passing both (all seven detail routes) rendered them on one line — the anchor is now wrapped in a block `<p data-reveal>` so the eyebrow always drops to its own line.

- 2026-08-27 — **CMS-editable footer + homepage contact/nav content**. Audit found the footer consumed zero CMS fields and CloseBlock ignored its `blocks.close` fields with its own hardcoded contact details. Global single type gained contact fields (`generalEmail` footer / `partnershipEmail` CTA — two fields, user-confirmed —, `phone`, `footerAddress`, `officeLine`, `utcNote`), footer fields (`footerBlurb`, `footerContactHeading`, `footerColumns` via new `shared.link-column`, `socialLinks` as `shared.link` with keyword-matched icons + globe fallback, `legalLine`, `footerTagline`), `headerCta` (Contact pill) and `logoWhite` (dark-surface logo). `blocks.close` gained `routes` (new `shared.route-card`), `contactHeading`, `contactText`; CloseBlock renders its CMS fields again with `*text*` → lime `<em>` title parsing, buttonLink defaulting to `mailto:partnershipEmail`, contact rows from Global. New `src/lib/global.ts` `fetchGlobal()` (deep populate, `populate=*` fallback while the schema lags); Layout threads props to Header/Footer; homepage POPULATE unchanged (`blocks.close` `populate=*` reaches `routes`). Every field falls back to the previous hardcoded copy. Locked by scope choice: ChallengeCycle steps, WhatWeDo icons/descriptions, Impact voyage labels/outcomes/photos. `backend/apply-editable-globals.js` (two-stage-safe: pre-schema-deploy fixes only the five legacy close fields, post-deploy seeds routes + Global where unset) — **gotcha:** production stores the stale v3 "Bwabwai" close copy which renders the moment this branch deploys, until the script runs. Generated types hand-updated. Branch `feature/cms-editable-footer-contact`.

- 2026-08-26 — **Challenge heading pinned in view on mobile**. `ChallengeCycleBlock.astro`: when the scroll-driven stage is enhanced, the "Our challenges are not loud, but their effects are real." heading now stays pinned inside the sticky stage at every screen size, not just lg+ — on <1024px a compact copy (serif `clamp(1.3rem, 2.8vw + 0.6rem, 1.9rem)`, eyebrow + tick kept) pins near the viewport top (`top: calc(5rem + 1svh)` clears the fixed navbar; `left: 4.75rem`/`6.5rem@sm` clears the numbered rail) while the steps and ghost numeral recentre below it (`.ek-slide` `padding-top: clamp(9rem, 24svh, 12rem)`, ghost `top: 58%`). The in-flow heading is now clip-hidden at all sizes when enhanced (was lg-only; stays in the accessibility tree) — the `.ek-flow-wrap` padding reset, `.ek-flow-head` clip and `.ek-stage-head` display moved out of the lg media query into the base enhanced rules, so the lg block only repositions the shared heading as the left column. No-JS and reduced-motion unchanged (static list, normal in-flow heading). Branch `fix/challenge-mobile-pinned-heading`, merged ff (`54282b6`), dist regenerated (`f50efc8`), pushed.

- 2026-08-26 — **"Work with us" CTA section + ek footer**. `CloseBlock.astro` rewritten wholesale (per `~/Downloads/THE-CTA-SECTION.md`): white "Bwabwai" close → dark-teal "Work with us" section in the Track-record gradient family; head (eyebrow, "Back work that is *already happening*" with em in `text-ek-lime-bright not-italic`, lead), three glass route cards funders-first (Fund a programme / Deliver with us / Bring us to your people, uppercase audience label above each heading), contact block under a lime separator (mailto pill, Email/Phone/Office rows, UTC+12 note). Copy locked verbatim (British, no em dashes, the "not the right partner" line unshortened); CMS `blocks.close` fields no longer rendered (heading needs an `<em>`), interface kept, no apply-script needed. The brief's reference `empower-landing-v3.html` predated the section — built fresh from spec. Micro-motion at user request: 120 ms card stagger, hover lift/ring-lime/top accent bar, separator draws on reveal (`.cta-rule` scaleX off `.is-visible`, static no-JS/reduced-motion). Footer (site-wide) re-homed from `bg-slate-900` to `linear-gradient(180deg, ek-900 → #04181b)` to fix the dark-on-dark seam — faint lime hairline + bwabwai-roots SVG (opacity 0.11) grow down from the junction; all slate/lime-300/teal-300 utilities retinted to ek tokens. Branch `feature/cta-section`, merged ff (`40bd337`), pushed.

- 2026-08-26 — **Featured projects cards above the pull quote**. `ProgrammesBlock.astro` rebuilt from text list rows (status pills, partner lines) into WhatWeDoBlock-language photo cards: the **4 latest projects** from the build-time `projects` collection (publishedAt/createdAt desc, same sort as /our-programs), image + white serif title + glass arrow chip over an ek-900 scrim, each card linking to `/our-programs/[slug]`; imageless projects get a white fill; "All our work" button and `id="our-work"` kept; default heading → "Featured projects" (sentence case, user-confirmed; started as a CMS-items-title-matched design, user then switched to latest-4 — the CMS `items` list is no longer rendered though the field stays in type + schema). Order swap (user request): Featured projects renders **above** testimonials — enforced in `index.astro` after the CMS fetch (array reorder if testimonials precedes programmes; admin drag-reordering of these two blocks is intentionally ineffective), defaults fallback swapped to match; background rhythm preserved by trading section colors (Programmes paper→**mist**, Testimonials mist→**paper**; placeholder + focus-ring offset retuned). `backend/apply-featured-projects.js` (fetch-modify-put, `__component`-first gotcha respected) updates the stored CMS heading — **not yet run against production**. Found while verifying: production CMS homepage has no `blocks.partner-marquee` entry, so the funding-partners marquee is absent from the live homepage (defaults fallback only) — pre-existing. Production content gaps for the cards: only 2 project entries exist ("American Spaces" with image, "Community Empowerment" without) — row fills to 4 automatically as projects are published. Branch `feature/featured-projects-cards`.

- 2026-08-26 — **"The Challenge" scroll-pinned cycle + Strategic-focus rewrite of the areas-of-work block**. Two landing changes merged together from `feature/challenge-cycle-section`. (1) New `ChallengeCycleBlock.astro` directly under the hero (both CMS-blocks branch and defaults fallback; CMS wiring deferred — copy is locked from the donor brief, with a user-supplied final close paragraph 2026-08-26): white stage pins via `position: sticky` for ~6.5 viewport-heights (`calc(9 * 65svh + 100svh)`) while ~1.5 KB of rAF-throttled scroll JS drives which of nine steps is on stage — left rail of numbered nodes fills dot-to-dot (fill rescaled ×9/8 so the line meets each dot), giant serif ghost numeral, "keep scrolling" hint; on lg+ the heading lives inside the stage as a left column (flow heading clip-hidden for screen readers, in-stage copy aria-hidden) with the rail at 45%; the close sits in the same section pulled up `-15svh` (loop-back glyph on the rail axis, lime "Conditions can be changed.", final statement in an ek-900 panel with teal glow + loop watermark). Progressive enhancement: server-rendered plain `<ol>` ("Step N of 9"); `.ek-enhanced` only added when JS runs and reduced-motion is off, steps hide via opacity/transform only. Direction B (static spine, zero JS) was built and replaced by A same-day at user request. Gotcha: background Chrome tabs don't play CSS transitions or re-layout on resize — verify via JS classes, not screenshots. (2) WhatWeDoBlock: eyebrow "What we do" → "How we respond", heading "Four areas of work" → "Strategic focus" (sentence case per site style), card titles became action statements ("We empower leaders & communities" etc. — keyword icon/photo/link matching unaffected), card descriptions no longer rendered (title-only cards, `pb-8` bottom padding; detail lives on /our-programs), `description` dropped from the component's AreaItem type but kept in the CMS data. `backend/apply-strategic-focus.js` (fetch-modify-put, keyword-matched so idempotent) ran against production with a fresh Strapi Cloud token — the tokens in both `frontend/.env` and `backend/.env` 401 on production; the fresh one was pasted in chat, so delete it in admin after use (persisting it to .env was declined by policy). Branch `feature/challenge-cycle-section`.

- 2026-08-25 — **Areas of work as a photo-card row (CMS-editable photos)**. WhatWeDoBlock third redesign in the landing series: ledger panel → single row of four portrait photo cards (1 / 2 / 4-up responsive; 16:11 on mobile, 4:5 from sm) — photo fills the card under an ek-900 bottom scrim, white serif title + small `#cfe0db` description overlaid, glass icon chip top-left (floods ek-500 on hover), glass arrow chip top-right (turns lime, −45°→0° rotate on hover), card lift + slow 1.06 photo zoom; per-row "0N · Area of work" eyebrows removed (section-level "01 · What we do" journey eyebrow kept). Photos are keyword-matched bundled fallbacks from `assets/images/community/` (leadership→challenge-leadership, digital→challenge-digital, partner→challenge-climate, innovat→challenge-work; `impact-engagement-*` skipped — still duotone placeholders; ICONS array merged into VISUALS `{match, svg, photo}`), **overridable per item from Strapi**: `shared.area-item` gained a single-image `photo` media field, homepage populate deepened to `[blocks.what-we-do][populate][items][populate]=*` (verified 200 against production *before* the schema deploy — no defaults-fallback window this time), CMS photo renders as a plain remote `<img>` (PartnersBlock `absoluteUrl` pattern) with the bundled `<Image>` as fallback. Leadership photo shows a prominent US flag — flagged to user, kept pending a better shot. Interim iteration (detached offset cards, woven left/right rhythm) built and discarded same-day in favour of the photo row. Diagnosed hero-photo/logo "not rendering": dev server predating the sharp install 500s on `/_image` (MissingSharp) — restart fixes; sharp 0.34.5 installed, prod build unaffected. Branch `feature/areas-of-work-cards`.

- 2026-08-25 — **Landing UI polish: areas-of-work ledger, full-bleed hero photo, adaptive floating navbar**. WhatWeDoBlock: 2×2 cards (ragged heights) → single white ledger panel, four full-width linked rows — keyword-matched line icons (maneaba-people / screen / overlapping rings / lightbulb) in mist tiles that flood ek-500 on hover, "0N · Area of work" eyebrows mirroring /our-programs, lime left-edge bar + arrow-chip hover, 90ms reveal stagger; each row deep-links to its strategy's section on /our-programs via new slug anchor ids (`scroll-mt-28`). Motion.astro: fixed site-wide bug — ClientRouter sets `scrollRestoration='manual'` and drops native `#fragment` jumps (initial load *and* soft nav); now scrolls to the hash on `astro:page-load` with `behavior:'instant'` (the global smooth scroll-behavior got cancelled mid-flight by the router). HeroBlock: photo left its 400px card — fills the right half full-height bleeding off the viewport edge, CSS `mask-image` melts its left side into the dark bg (a painted gradient overlay left a visible seam — mask is the fix), 24s Ken Burns drift (reduced-motion off), glass "South Tarawa · Kiribati" chip, top scrim for navbar legibility, `overflow-hidden` on the container (the drift transform otherwise spills the img left of the mask), 16:10 photo card now shown on mobile (was hidden). Header floating variant: white pill bar → full-width transparent bar (big white logo left w/ drop shadow, links+search+lime Contact right, glass-pill hovers) that is `fixed` and, past 24px scroll, gains white bg + shadow, crossfades to the full-colour logo, flips links dark with reverse-contrast hover (ek-900 pill, white text) — `data-scrolled` attr toggled by a scroll listener (swapped, not stacked, across ClientRouter navs) driving `group-data-[scrolled]:` variants; capsule iteration rejected (logo too small). Floating mode always uses bundled logos (a CMS colour logo would vanish on dark). Sticky non-floating header untouched. Gotchas: dev-server images 500 "MissingSharp" until the dev server is restarted (sharp is installed, the running server predates it); Chrome-extension full-page screenshots right after reload can be stale — zoom/scroll captures are reliable. Branch `feature/what-we-do-redesign`.

- 2026-08-25 — **Landing page content v3 (donor-review rewrite)**. Nine sections → six with final approved copy from ~/Downloads/CONTENT-IMPLEMENTATION.md (verbatim, British spelling), rendered in the existing ek aesthetic: hero ("Thriving, resilient futures", CMS eyebrow/heritage fields, secondary CTA re-enabled as "Partner with us"), new blocks.what-we-do (four strategies, not five), blocks.impact rewritten to real delivery figures (5 / 40+ / 1,500+ / 3, static, no countup, honesty note), testimonials → single role-attributed pull quote ("A faith leader · July 2026") + anonymity note, new blocks.programmes (status pills, id="our-work"), new blocks.close; Challenges/Threats/Partners/Future dropped from the homepage (components kept). Nav → Our Work(/our-programs)/Resources/Blog/About with Contact as the header CTA pill; footer lost the newsletter form, gained real contact block + Digital Kiribati Inc legal line. backend/apply-landing-v3.js replaced homepage blocks + global nav wholesale on local and production (REST PUT published directly — no admin publish needed; the publish webhook triggered the final Vercel rebuild). Verified live on empower.org.ki. Gotchas: frontend populate keys for unknown components 400 until the schema deploys (page falls back to hardcoded defaults — which were set to the v3 copy, so the interim deploy state was correct); expired local API token fixed by nulling lifespan/expires_at in .tmp/data.db. Events past/upcoming split from the absorbed fix/donor-review-quick-fixes branch shipped in the same merge. Branch feature/landing-content-v3, merged ff (891997c), deleted.

- 2026-08-24 — **Real photos in "The threats to our roots" (ChallengesBlock)**. Overwrote the four duotone placeholders in `frontend/src/assets/images/community/` with real photos: `challenge-climate.jpg` ← eroding rocky shoreline, `challenge-work.jpg` ← youth on a village field, `challenge-digital.jpg` ← outer-island thatched village, `challenge-leadership.jpg` ← community meeting indoors. Treatment (sharp, matches hero photo): 1200×800 attention crop, saturation 0.88, `#2a8089` ek-500 soft-light wash, mozjpeg q80; the indoor leadership shot additionally brightness 1.14 to match the outdoor exposure. `ChallengesBlock.astro`: new positional `PHOTO_ALTS` array wired through defaults + CMS mapping, `<Image alt>` no longer empty; production CMS item order verified to match the photo order (climate, unemployment, digital, leadership). Gotcha: querying Strapi with bracketed populate params via curl needs `-g` (globbing eats the brackets). Branch `feature/challenge-photos`.

- 2026-08-17 — **Grants & funding resource articles (tags + related articles)**. Strapi: new `tag` collection (`name` unique, `group` enum stage/topic/audience, D&P off) and `article` collection (`title`, `slug` uid, `category`, `excerpt`, `meta_description`, `body` richtext, `author`, `reading_time`, `last_reviewed`, M2M `tags`, D&P on); bootstrap seeds Public `find`/`findOne` for both, the 18-tag closed vocabulary, and the first published article ("What a grant is, and what it is not") from `backend/src/seed/grants-articles.ts`; the two new types were hand-added to `types/generated/contentTypes.d.ts` (Strapi regenerates identically on dev start). Frontend: `articles` collection in `content.config.ts` (softFetch `/api/articles?populate=*`); prerendered `/resources/articles/[slug].astro` in the ek aesthetic — PageHeader (category eyebrow, byline, lime tag chips), `marked` body with post-processing (`> **Label**` blockquotes → mist callout panels w/ condensed labels, tables wrapped in `.table-wrap` for x-scroll, whole-bold paragraphs classed `pullout` so the standfirst renders as a lead and standalone questions as ek-paper cards — a `:has(> strong:only-child)` selector was rejected because glossary `**Term.** text` paras match it, text nodes don't count for `:only-child`); related-articles resolver in `src/lib/related-articles.ts` implements the tag-guide rule (same stage tag → shared topic tag → tagged `grants`, cap 4); `/resources` index gained a "Guides & articles" card section above the legacy grid. Source material spec'd from `~/Downloads/article-01-{preview.html,what-is-a-grant.md}` + `tag-guide.md` (preview treated as design spec, not embedded). Deliberately out of scope: tag browse pages (chips are non-links), i18n on articles. Branch `feature/grants-articles`.

- 2026-08-17 — **Footer newsletter subscription → Strapi CRM**. Strapi: new `subscriber` collection type (`backend/src/api/subscriber/` — `email` email/required/unique, Draft & Publish off); bootstrap constant renamed `PUBLIC_READ_ACTIONS` → `PUBLIC_ACTIONS` (fn `ensurePublicPermissions`) and now seeds Public `create` on subscriber — required because the `STRAPI_API_TOKEN` in `frontend/.env` is stale (401s); the action still prefers the token when one is set. Frontend: `subscribe` Astro action in `src/actions/index.ts` (Zod `z.email()`, honeypot silently succeeds, duplicate-email 400 from the unique constraint treated as success, `FORBIDDEN` ActionError explains the permission fix); `Footer.astro` form gained `method="POST" action={actions.subscribe}` as no-JS fallback + hidden honeypot input, submit intercepted by a module-scope delegated listener (ClientRouter-safe) that calls `actions.subscribe(new FormData(form))`, disables the button while pending, and shows lime success / red error via `isInputError`. Deleted the Velocity stub `src/pages/api/newsletter.ts` (only logged emails; sole referencer is the unused `patterns/NewsletterForm.astro`). Same day, separately merged: hero photo (`feature/hero-photo`, commit `0b45a0b`) — real community photo cropped 4:5/1200×1500, mozjpeg q80, ek-500 soft-light grade, replacing `hero-placeholder.png`. Branch `feature/footer-subscription`.

- 2026-07-12 — **Removed footer top border line**. One-line fix: `frontend/src/components/empower/Footer.astro` had `border-t border-slate-200` on the `<footer>` element — a light gray full-width hairline that was visible on the landing page where the dark FutureBlock meets the dark footer (invisible against white sections on inner pages). Removed the border classes. Branch `fix/footer-top-border` ff-merged to `main` (commit `edbc5ce`), deleted, pushed.

- 2026-07-12 — **Fully functional site search (dev + Vercel production)**. Root causes: (1) production search was dead — the old `postbuild` (`pagefind --site dist/client`) indexed `dist/client`, but the Vercel adapter serves `.vercel/output/static`, which never got a `pagefind/` dir; (2) dev had no index at all (Pagefind only indexes built HTML). Fixes: new `frontend/scripts/build-search-index.mjs` (Pagefind Node API — one index of `dist/client` written to both `dist/client/pagefind` and `.vercel/output/static/pagefind`), chained directly into the `build` script (`astro build && node …`, `postbuild` removed) so it runs identically under local npm and Vercel's `pnpm run build`; `pagefindDev` integration in `astro.config.mjs` rebuilds the index from the last build on dev-server start (fire-and-forget, ~1s) and serves `/pagefind/*` via middleware (HEAD-aware, path-traversal guarded) — dev search reflects the last `npm run build`, rerun to refresh. `Search.astro` redesigned to ek tokens (ek-900 blurred backdrop, mist/olive accents, lime `mark` highlights, kbd-hint footer) with ⌘K/Ctrl+K toggle, `/` opens (guarded against typing in fields), Esc closes, focus returns to the trigger, mobile-friendly sheet. Latent bugs fixed: document-level keydown was re-bound on every `astro:page-load` (stacked handlers) — now bound once at module scope; Pagefind's `ui.css` was imported inside the `<script>` so ClientRouter swaps dropped the JS-injected style tag, leaving the input unstyled after navigating from a result — moved to frontmatter so it's in the persistent page CSS bundle. Gotcha: `astro preview` doesn't work with the Vercel adapter — test search in dev. Branch `feature/site-search`.

- 2026-07-12 — **Strapi → Vercel rebuild webhook (event fix)**. No code changes — dashboard config + diagnosis only. Findings: the pipeline was actually working — a Vercel deploy hook `strapi-content` (branch `main`, created 2026-07-11) exists on project `ekwebsite`, and Strapi Cloud's webhook (admin → Settings → Webhooks) POSTs to it; hook-triggered builds refetch all Strapi content (loaders are array-returning, no content-layer cache issue; build logs showed clean content sync). The perceived failure was that edits made *before* the hook existed never triggered builds, plus the ~1–2 min build delay. Real defect: each publish fired **two** deployments because the Strapi webhook was subscribed to `entry.update`/`entry.create` in addition to `entry.publish` (a publish emits update + publish). Fix (done in Strapi Cloud admin UI): events trimmed to `entry.publish` / `entry.unpublish` / `entry.delete` only — draft saves no longer burn build minutes. Verified: republish triggered exactly one deploy-hook build (07-12 03:20 UTC) → READY. Gotchas: Strapi webhooks live in the production DB (admin JWT required — content API tokens 401 on `/admin/*`); the `STRAPI_API_TOKEN` in `frontend/.env` 401s even on the content API, likely stale; Vercel env vars are `sensitive`-type (values not readable via CLI/API — empty strings are masking, not misconfig).

- 2026-07-11 — **Vercel Web Analytics**. Installed `@vercel/analytics@2.0.1` via pnpm (npm errors on a pre-existing `@astrojs/vercel@11` ↔ Astro 6 peer conflict; pnpm-lock.yaml is the tracked lockfile). `BaseLayout.astro` head renders `<VercelAnalytics />` from `@vercel/analytics/astro` beside the GA/GTM `Analytics.astro` — all layouts wrap BaseLayout, so coverage is site-wide. Script no-ops locally and is served by Vercel at `/_vercel/insights/script.js` in production; Web Analytics must be enabled in the Vercel dashboard. Build passes; tracker confirmed in built HTML. Branch `feature/vercel-analytics`.

- 2026-07-11 — **Disabled "Coming Soon" buttons**. `Header.astro`: both "Build your skills" CTAs (desktop pill + mobile menu) lost their `href`, gained `pointer-events-none opacity-50 cursor-not-allowed` + `aria-disabled="true"`, hover/lift utilities removed. `HeroBlock.astro`: the "See our 2026–2030 vision" secondary button got the same disabled treatment; unused `secondaryLink` const removed (CMS `secondaryButtonLink` field stays in the schema for re-enabling later). Verified via dev server (all three anchors render disabled, no stray `href`); production build passes. Branch `feature/disable-upcoming-buttons`.

- 2026-07-07 — **CMS-editable Our Partners page + landing-aesthetic redesign**. Strapi: new `partners-page` single type (`backend/src/api/partners-page/` — `eyebrow`, `title`, `description`, `introHeading`, `intro` richtext, `image` single media, `ctaHeading`/`ctaText`/`ctaLabel`/`ctaUrl`; Draft & Publish on). Bootstrap adds `api::partners-page.partners-page.find` to Public seeding and `seedPartnersPage` (idempotent `findFirst` → create + publish with the page's previous hardcoded copy). Frontend: `our-partners/index.astro` rebuilt — null-safe fetch of `/api/partners-page?populate=*` (about.astro pattern, hardcoded fallbacks for every field); PageHeader banner now CMS-fed; `01 · Why partnership` white magazine section (gradient serif h2 from `introHeading`, `intro` via `marked` prose, 4:5 sticky image — CMS upload or bundled `impact-engagement-01.jpg` fallback — with an overlapping `ek-900` stat chip showing partner count + unique joint-project count); `02 · Who we work with` mist partner grid (white rounded-2xl cards, mist logo tiles with condensed text fallback, serif names, `ek-900` project-count pill with lime text + arrow nudge, hover lift, per-row 80ms reveal stagger); `03 · Work with us` dark gradient CTA band (CMS heading/text/label/url, secondary outline pill → `/our-programs`). Partner cards still sourced from the build-time `partners` collection. Verified: production build passes, desktop screenshot via headless Chrome through `astro preview`, and a flip-test (sqlite title change → rendered through `astro dev` → reverted) proving the page reads live CMS data. Note: 390px headless-Chrome screenshots show a right-edge cut on *all* pages (no mobile emulation in old headless) — artifact, not a layout bug. Branch `feature/partners-page-cms`.

- 2026-07-06 — **About, Contact & 404 redesigned to the landing aesthetic**. `about.astro`: old slate/teal template replaced with the landing vocabulary while keeping the Strapi `basic-page` fetch, `## `-heading splitter, and principles parser untouched — full-bleed dark `ek-900` hero under the floating pill navbar (`floatingHeader`, radial teal glow + bwabwai leaf, gradient Playfair h1, lime `<mark>` tagline, condensed chip row, 80–280ms reveal cascade); `01 · Our story` white magazine section (Playfair drop cap now `ek-olive`, offset 3:4 photo pair from `community/impact-engagement-*` — `lg:sticky top-28`); `02 · Why we exist` mist section with dark/light Mission–Vision card duet (ek-900 glow card vs. white card, hover lifts, blurred corner glows); `03 · Our approach` numbered principle cards (ek-900 number pills, mist icon tiles flooding `ek-500` on hover, 80ms stagger, keyword→icon map kept); `04 · Get involved` dark gradient band in the FutureBlock style (condensed gradient statement + lime/outline pill CTAs, `/#our-work` anchor verified). `contact.astro`: converted to `floatingHeader` + `PageHeader` banner; mist section with white info cards (mail/pin icon tiles, olive condensed labels, hover lift), bwabwai-style olive-border pull line, white form card with `ek` focus rings (`ek-500` border + ring), lime pill submit, lime-tinted success panel — Astro Actions flow (`submitContact`, honeypot, `isInputError`) unchanged. `404.astro`: moved off Velocity's `LandingLayout`/`brand-*` onto `Layout` + `floatingHeader` — `min-h-svh` dark panel, giant Playfair 404 with floating digits (gradient middle 0, `prefers-reduced-motion` disables the float), condensed "Error 404 · Lost at sea" eyebrow, gradient heading, pill CTAs, quick-link chips to the five real sections; `noindex` kept. All three verified via headless-Chrome screenshots through `astro preview`; production build passes. Branch `feature/about-redesign`.

<!-- Keep this updated. Earliest to latest -->

- 2026-06-09 — **Scaffolded Strapi 5 backend** (`backend/`). Strapi 5.47.1, TypeScript, SQLite. Installed `fnm`, pinned Node 22 via `.node-version` (Strapi 5 rejects Node 25). Branch `feature/strapi-scaffold` merged ff to `main` (commit `aef92b4`) and deleted.
- 2026-06-09 — **Added four Strapi 5 content types** (`event`, `blog`, `basic-page`, `web-form`) directly under `backend/src/api/` (no branch — committed straight to `main` as `3ff10f9` during the catch-up).
- 2026-06-09 — **Scaffolded Velocity Astro 6 frontend** (`frontend/`) from `southwellmedia/velocity`, npm-installed under Node 22, wired `src/content.config.ts` to Strapi via Content Loader API async loaders (mapping `documentId` → Astro `id`), lifted Strapi base URL into `astro:env` as `STRAPI_URL`, added `marked` for richtext rendering, built blog + events list/detail pages, removed Velocity's local-markdown `[...slug].astro`. Committed straight to `main` as `a2fa3bc` during the catch-up.
- 2026-06-09 — **Contact form via Astro Actions → Strapi `web-form`**. Added `src/actions/index.ts` with `contact.submit` (Zod 4 input using `z.email()`, honeypot, `ActionError` on Strapi failure, optional `STRAPI_TOKEN` bearer). Rewrote `src/pages/contact.astro` to use `action={actions.contact.submit}` with `isInputError()` for field-level errors and `prerender = false`. Switched site to hybrid via `@astrojs/node` adapter (standalone) — bumped `astro` to `^6.4.5`. Deleted the old `/api/contact.ts` stub. Branch `feature/web-form-action` merged ff to `main` and deleted.
- 2026-06-09 — **Empower Kiribati landing page**. Replaced the Velocity demo home with brand-specific components under `frontend/src/components/empower/` (Header, Hero "The Future", OurWork four-pillar grid, Impact three-stat grid, LatestEvents + LatestNews pulling top 3 from Strapi via `getCollection`). Uses standard Tailwind v4 utilities (slate / teal / lime); image placeholders are gradient divs pending real assets. Branch `feature/empower-landing` ff-merged to `main` (commit `3bdd8cc`) and deleted.
- 2026-06-09 — **Resource content type + frontend pages**. Strapi: three components under `backend/src/components/content-blocks/` (`video.url`, `download.file`, `article.external_link`) and a new `resource` collection (`title`, `description`, `content_blocks` dynamic zone, Draft & Publish on) under `backend/src/api/resource/`. Frontend: `resources` collection in `content.config.ts` (Zod 4 discriminated union over `__component`), populate via `?populate[content_blocks][populate]=*`. Pages: `src/pages/resources/index.astro` (card grid) and `src/pages/resources/[id].astro` (getStaticPaths with string ids, switch over `__component` to render iframe/Watch Video, Download File, and Read External Article cards). Branch `feature/resource-content-type` ff-merged to `main` (commit `5cac98a`) and deleted.
- 2026-06-09 — **Shared `Layout` wrapper (Header + Footer)**. Added `src/layouts/Layout.astro` (thin wrapper around `BaseLayout` that plugs the empower `Header` into `slot="header"` and a new `Footer` into `slot="footer"`) and `src/components/empower/Footer.astro` (slate/teal/lime brand). Switched `BaseLayout` body to `flex-col` so the footer hugs the viewport bottom on short pages. Migrated `index`, `blog/index`, `blog/[id]`, `events/index`, `events/[id]`, `resources/index`, `resources/[id]` from `BaseLayout` → `Layout`; dropped the local `<Header slot="header" />` from `index.astro`. Static `about`/`contact`/`404` intentionally stayed on `BaseLayout`. Branch `feature/layout-wrapper` ff-merged to `main` (commit `0a2f3f3`) and deleted.
- 2026-06-09 — **Partner + Project content types with relational frontend pages**. Strapi: two new collection types under `backend/src/api/` — `partner` (`name`, `logo`, `website_url`) and `project` (`title`, `description` richtext, `image`) — with a many-to-many relation declared on `partner.projects` (owning, `inversedBy: "partners"`) and mirrored on `project.partners` (`mappedBy: "projects"`). Both Draft & Publish. Frontend: added `partners` and `projects` collections to `content.config.ts` (fetched with `?populate=*`, Zod 4 schemas with lightweight `partnerRef`/`projectRef` for the M2M). Pages: `our-partners/index.astro` (alphabetical card grid with logo + project count), `our-partners/[id].astro` (`getStaticPaths` over `documentId`; shows logo, website link, and associated project cards), `our-programs/index.astro` (date-sorted grid with image, description excerpt, clickable partner badges linking back to `/our-partners/[id]`). Updated `OurWork.astro` landing pillars so PROGRAMS → `/our-programs` and OUR PARTNERS → `/our-partners`. Branch `feature/partners-projects` ff-merged to `main` and deleted.
- 2026-06-09 — **Brand logo in Header + Footer & Public read perms seeded on bootstrap**. Copied `Full color Full logo.webp` and `White color Full logo.webp` into `frontend/src/assets/branding/` as `empower-logo-full.webp` (used on the white Header) and `empower-logo-white.webp` (used on the dark Footer). Both rendered via `astro:assets` `<Image>` with responsive `widths`/`sizes` — Astro emits four WebP variants per logo at build time. Replaced the prior "EMPOWER · *Kiribati*" text lockup in both `Header.astro` and `Footer.astro`; navbar logo loads eagerly (above the fold) with a subtle `hover:scale-[1.03]`. Backend: `backend/src/index.ts` bootstrap now runs `ensurePublicReadPermissions` — an idempotent loop that inserts `api::testimonial.testimonial.find` and `…findOne` into `plugin::users-permissions.permission` for the Public role if missing (additive only, never overwrites existing perms). Survives `.tmp/` resets and removes the manual admin-UI click. Branch `feature/empower-logo` ff-merged to `main` and deleted.
- 2026-06-10 — **Pillar categorization for Projects (M2M + slug URLs)**. Strapi: new `pillar` collection (`title` string, `description` richtext, Draft & Publish on) under `backend/src/api/pillar/`, with a many-to-many relation to Project — `project.pillars` (manyToMany, `mappedBy: "projects"`) mirrored by `pillar.projects` (manyToMany, `inversedBy: "pillars"`). `backend/src/index.ts` bootstrap seeds Public `find`/`findOne` for `api::pillar.pillar` and idempotently creates+publishes the four default Pillars (Empowering Leaders & Communities, Building Partnership for Impact, Creating Conditions for Innovation, Enabling Digital Participation) when missing. Frontend: `content.config.ts` adds a `pillars` collection (softFetchStrapi, Zod for title/description) whose loader derives a URL-safe `slug` from each title via inline `slugify` (NFKD, strip combining marks, `&`→`and`, non-alnum→`-`); `projects` schema gains `pillars[]` (pillarRef). `OurWork.astro` builds a case-insensitive title→slug map and routes each pillar card to `/pillars/{slug}` with a unified "Read more →" CTA (falls back to `/#our-work` when no match). Dynamic route renamed `/pillars/[id].astro` → `/pillars/[slug].astro` (`getStaticPaths` over `pillar.data.slug`); renders the Pillar title in Khand + description through `marked` into a Tailwind `prose-slate prose-lg` article, followed by a 3-column grid (`grid grid-cols-1 md:grid-cols-3 gap-6`) of the pillar's projects with image / title / description excerpt / partner badges (donor logo + name, linking back to `/our-partners/{documentId}`); partners and their logos are loaded via a `partnerById` map; project filtering uses `project.data.pillars.some(ref => ref.documentId === pillar.id)`. Branch `feature/pillars` ff-merged to `main` (commit `e717d16`) and deleted.
- 2026-06-10 — **Photos on News Updates**. Strapi: added `photo` (media, single image, `allowedTypes: ["images"]`) to `news-update` schema — hot-reloaded into the running dev instance. Frontend: switched `news` loader in `content.config.ts` to `?populate=*` so Strapi 5 returns the flattened media object, and extended the Zod schema with `photo: strapiImage` (nullable/optional via the shared helper). Hero news rows in `src/components/empower/Hero.astro` gained a 48×48 rounded thumbnail on the left (object-cover, ring-1, hover scale) with a gradient placeholder fallback when an entry has no photo; STRAPI_URL prepended via an `absoluteUrl` helper. `/news/[id].astro` now renders a 16:9 hero figure between the back link and the title (rounded-2xl, shadow, `loading="eager"`), conditionally on `photo`. Branch `feature/news-updates` (extending the prior News Updates work in the same branch).
- 2026-06-10 — **Dynamic News Updates in Hero Section**. Strapi: new `news-update` collection (`title` string, `summary` text, `content` richtext, `date` date, Draft & Publish on) under `backend/src/api/news-update/`. `backend/src/index.ts` bootstrap now also seeds Public `find` / `findOne` on `api::news-update.news-update` alongside testimonial. Frontend: `news` collection added to `content.config.ts` (Zod 4 schema for title/summary/content/date, fetched via `softFetchStrapi('/api/news-updates')` so builds survive empty/unseeded state and map `documentId` → `id`). Hero green panel rewritten: replaced the static "Featured Initiative" block with a "Latest News" list — top 3 entries by `date` desc, each row links to `/news/{documentId}`, hover state slides the arrow + tints the title lime, graceful "Latest news coming soon." fallback. New dynamic route `src/pages/news/[id].astro` (`getStaticPaths` over string `documentId`, prose richtext via `marked`, Buffalo eyebrow + Khand display heading, optional `summary` shown as a teal-bordered lead paragraph). Branch `feature/news-updates`.
- 2026-06-09 — **Refined global structure, landing page, typography, and motion**. Strapi: new `testimonial` collection (`quote` text, `author`, `role`, single `image`, Draft & Publish) under `backend/src/api/testimonial/`. Frontend chrome: Header nav locked to About / Our Work / Resources / Blog / Events / Contact with a lime "Build your skills" CTA and an animated lime underline on hover; Footer rebuilt with newsletter subscribe form, Facebook/YouTube/LinkedIn icon links, and primary nav. Landing assembly in `index.astro`: Hero → Challenges → OurWork → Impact → TestimonialCarousel → Future → PartnerCarousel. New empower components: `Challenges.astro` (four-card grid for Climate Change / Unemployment / Low Skills / Family Struggles with stat + striped placeholder for future visuals), `TestimonialCarousel.astro` (auto-rotating carousel with prev/next + dots, graceful empty state), `PartnerCarousel.astro` (CSS-keyframe marquee with edge mask, pause-on-hover, reduced-motion fallback), `Future.astro` (the prior "We are building together" content, freed up so `Hero.astro` could be rewritten with Support Us + Strategy 2026–2030 CTAs and a stats strip). `content.config.ts` gained a `testimonials` loader plus a `softFetchStrapi` helper that returns `[]` on 403/404 so the build survives until the Public role is granted `find`/`findOne` on Testimonial. Typography swapped at the theme-token level: `--theme-font-sans` → Plus Jakarta Sans Variable, `--theme-font-display` → Bricolage Grotesque Variable (Fontsource-variable imports in `styles/global.css`, applied to both `themes/default.css` and `themes/midnight.css`). Motion layer: new `Motion.astro` mounted once via `Layout.astro` powers `data-reveal` (IntersectionObserver fade-up, one-shot) and `data-countup` (eased number tween that preserves prefix formatting + suffixes like `+`, `K`, `M`, `$`); honors `prefers-reduced-motion`. Hover micro-interactions applied across Challenges, OurWork pillars, Impact stat cards, Hero image card + CTAs, Future values, Testimonial avatars, Header links, Footer socials. Branch `feature/global-refine`.
- 2026-06-11 — **Project Details and Testimonial**. Strapi: `project` gains `project_status` (enumeration `completed` / `on-going` — `status` is a reserved Strapi 5 attribute name and breaks saves if used), `objectives` (richtext), `location` (string), `metrics` (richtext), and a `testimonials` oneToMany relation (`testimonial.project` manyToOne, `inversedBy: "testimonials"`). Frontend: `projects` loader in `content.config.ts` derives a title-based `slug` per entry (replacing `documentId` in URLs) and the Zod schema gains the tracking fields + `testimonials[]` (testimonialRef). New `src/pages/projects/[slug].astro`: split header (status pill teal/lime, location pin badge, description prose, partner-logo badges, 4:3 image), teal-tinted Objectives panel, dark `bg-slate-900` Key Metrics section (arbitrary `[&_h3]` descendant variants because Velocity ships its own `.prose` CSS and `prose-*` modifiers are inert — no typography plugin), 2-col testimonial quote grid. Orphaned markdown heading markers (`###\nTitle`) are normalized before `marked.parse` so they render as real headings. Stretched-link cards (title `<a>` with `after:absolute after:inset-0`, nested links `relative z-10`) on `/pillars/[slug]`, `/our-programs`, and `/our-partners/[id]`. `Header.astro` mobile toggle re-binds on `astro:page-load` (header DOM is replaced on every ClientRouter swap). Dev-only `strapiAutoRefresh` integration in `astro.config.mjs` polls a cheap per-collection fingerprint every 10s and calls `refreshContent()` only on change, so admin edits appear on refresh without reload loops (timer cleared on hook re-entry + `astro:server:done`). Separately committed pre-existing WIP as `feat(ui)`: self-hosted Inter/Ubuntu via the Astro Fonts API + hero polish. Branch `feature/project-details` ff-merged to `main` (commit `c4748af`) and deleted.
- 2026-06-12 — **Staggered landing-page reveal transitions**. `Motion.astro` gained a `data-reveal-delay` attribute — the stagger is applied as an inline `transition-delay` only for the reveal and cleared on `transitionend`, so `transition-all` hover effects on the same cards stay instant (skipped under `prefers-reduced-motion`). Card grids in `Challenges`/`OurWork`/`Future` cascade at 100ms steps and `Impact` at 120ms; previously un-animated section intro paragraphs, the Testimonial header + nav buttons, the Partner header/"All partners" link, the partner marquee, and the Future image card joined the `data-reveal` system. Hero was already fully staggered via `[transition-delay:*]` classes — untouched (except the image-card badge copy: "Kiribati-led" → "From the ground", committed separately). Branch `feature/landing-transitions` merged to `main` and deleted.
- 2026-06-12 — **Content i18n with Kiribati language toggle**. Strapi: `resource` + `project` schemas localized (`pluginOptions.i18n.localized` at type level and on `title`/`description`/`content_blocks` resp. `title`/`description`/`objectives`/`location`/`metrics`; image, status, relations stay shared). Strapi's ISO list has no Gilbertese (`gil`) so the Kiribati locale is stored as `en-KI` ("Kiribati (Gilbertese)") and exposed in URLs as `?lang=kir` — mapping in `frontend/src/lib/i18n.ts`. Bootstrap seeds the locale idempotently and adds `resource`/`project` `find`/`findOne` to Public-role seeding (findOne was never granted; detail pages now call it at runtime). Frontend: `resources/[id].astro` + `projects/[slug].astro` switched to `prerender = false` (query params need SSR), fetch by `documentId` with `?locale=…&populate[localizations]=true`, fall back to English when a translation is missing, 404-rewrite when the entry doesn't exist; projects keep relations/media from the build-time collection and only override localized text fields. New `LanguageToggle.astro` pill switch renders only when `localizations` is non-empty, `aria-current` on the active language. Translations are human-authored in the admin (locale dropdown → write → "Publish multiple locales"); no machine translation. Note: `/resources/*` and `/projects/*` are no longer in the static build output — the node server must run in production (as it already does for `/contact`). Branch `feature/i18n-toggle` merged to `main` and deleted.
- 2026-06-12 — **i18n toggle extended to News Updates and Blog**. Mirrors the Resource/Project pattern: `news-update` schema localized on `title`/`summary`/`content` (`date` + `photo` shared), `blog` on `title`/`content` (`publish_date` shared); bootstrap seeds Public `find`/`findOne` for `blog` (its `findOne` was never granted; news-update already had both). `news/[id].astro` and `blog/[id].astro` converted to SSR (`prerender = false`) with `documentId` fetch + `?locale=…&populate[localizations]=true`, English fallback, 404-rewrite, and the shared `LanguageToggle` beside the back link. Verified live round-trip on blog (temp en-KI translation → toggle appeared → deleted → toggle gone). Branch `feature/i18n-news-blog` merged to `main` and deleted.
- 2026-07-05 — **Landing page redesign (design-first pass, dummy content)**. Branch `feature/landing-redesign` also carried the floating pill navbar + Pagefind site search and the Strapi `homepage` single type with its dynamic-zone block system (`blocks.*` components, `seed-homepage.js`, 8 block components under `frontend/src/components/blocks/`). Design pass over all blocks in three rounds: `<noscript>` override in `Motion.astro` (page no longer blank without JS); dead/circular CTAs fixed (navbar "Build your skills" → `/our-programs`, support CTAs → `/contact`); ThreatsBlock rebuilt as an accessible tab UI (roving tabindex, arrow keys, `aria-selected`; panels stack without JS) pairing a dark amber "The threat" card with a paper lime "Our answer" card + per-pillar CTA; ChallengesBlock drops `line-clamp-3` and gains amber icon chips/numbers; ImpactBlock redesigned around big gradient `data-countup` numbers + marker-highlighted pull quote; Testimonials/Partners scaffolds replaced with realistic dummy voices (initials avatars) and text-chip logos with hover lifts; PillarsBlock re-tinted to the ek palette (still dormant — not in the CMS zone); hero is full-viewport `min-h-svh` with a plain photo-slot card (`src/assets/images/hero-placeholder.png` — swap same filename for real photo); wave dividers removed; numbered journey eyebrows (`01 ·`…`06 ·`), lime→teal gradient heading ticks, pill buttons throughout; Playfair Display headings via Astro Fonts API (`--font-playfair` → `--font-serif`, mixed-case h1–h3, gradient text on hero h1/all h2s/Future closer) while eyebrows/buttons/numbers stay Saira Condensed. Gotcha: dev `_image` 500s ("Could not find Sharp") fixed by `npm install sharp`; start Strapi before Astro. Component naming still inverted vs. content (`ChallengesBlock` shows threats, `ThreatsBlock` shows answers) — renaming deferred with backend wiring. Merged to `main` (commit `c95a2d5`), branch deleted.
- 2026-07-05 — **Vibrant alternating section backgrounds**. Kept the light/dark alternation but recolored it into a symmetric rhythm: dark hero → mist Challenges → white Threats → **dark Impact** → mist Testimonials → white Partners → dark Future. New `--color-ek-mist` token (`#ddf1e8` cool seafoam) replaced the warm `ek-paper`/`ek-sand` washes on Challenges/Testimonials/Pillars; card hairlines went `border-ek-sand` → `border-ek-700/10`; Partners' top border + chips re-tinted to mist. ImpactBlock converted to a dark `ek-900` panel with radial teal glow, hero-style white→lime gradient h2, glass stat cards (`bg-white/[0.06]` + lime underline + white ring), white→lime gradient countup numbers, lime marker highlight, and `#cfe0db`/`#9fb9b4` body tones. `ek-paper`/`ek-sand` tokens stay (ThreatsBlock answer card + inner pages). Committed on `feature/landing-vibrant-bg` (`f271839`); merged to `main` together with the photography feature that branched off it.
- 2026-07-05 — **Humanizing photos, partner marquee, and site-wide Playfair headings**. Branch `feature/landing-photos` carried three pieces: (1) **Photos inside existing blocks** — ChallengesBlock cards gained 3:2 photo headers (number pill as dark glass chip on the photo, icon chip overlapping the photo edge on a white tile); ImpactBlock's outcomes checklist became a two-column band with an offset pair of 3:4 community photos (rounded, ringed, deep shadow on the dark panel). Placeholder duotone JPGs (sharp-generated, ~20 KB) in `src/assets/images/community/` — `challenge-{climate,work,digital,leadership}.jpg` (1200×800), `impact-engagement-{01,02}.jpg` (900×1200); overwrite same filename with real photos + fill alt texts. CMS wiring deferred to the backend-wiring feature. (2) **PartnersBlock logo marquee** — the static logo row is now a continuous right-to-left marquee (track duplicated once with `aria-hidden`, `translateX(0→-50%)` over 30s, edge fade masks, pause on hover, disabled under `prefers-reduced-motion` — same pattern as the old `PartnerCarousel`). (3) **Playfair Display headings site-wide** — base `h1–h6` rule in `global.css` sets `font-family: var(--font-serif)`, `--font-display` token repointed from Khand to the Playfair stack (all inner-page `font-display`/`prose-headings:font-display` usages switch over), about-page drop cap repointed, Header nav links `font-serif`. Playfair loaded at weights 500–800 covers bold/extrabold. Eyebrows (`font-condensed`) and Buffalo `font-accent` untouched. Merged ff to `main` (`11a4295`), branch deleted.
- 2026-07-06 — **Dynamic Global settings + fully editable homepage blocks (Threats CTA, Challenge icons, Impact, Partners)**. Branch `feature/global-settings` carried five pieces. (1) **Global single type**: `backend/src/api/global/` (`siteName`, `favicon` media, `logo` media, repeatable `navbarLinks` using new `shared.link` component); Public `find` seeded in bootstrap; published entry seeded via REST with the six current nav links. Frontend: `Layout.astro` fetches `/api/global?populate=*` (null-safe try/catch), threads `siteName`/`favicon` into `BaseLayout`→`SEO` (new optional props, `siteConfig` fallbacks) and `logo`/`links` into `Header.astro` (remote `<img>` with identical classes when CMS logo set, local `<Image>` fallback; floating-pill design untouched); shared types in `frontend/src/types/global.ts`. (2) **Threat CTAs**: `ctaLabel`/`ctaUrl` on `shared.threat-item`; ThreatsBlock button falls back to the pillar-anchor resolver + "Explore this pillar". (3) **Challenge icons**: `icon` enumeration (`waves`/`chart`/`screen`/`people`) on `shared.challenge-item`, mapped to a stroke-SVG Record in ChallengesBlock (media upload rejected — would lose `currentColor` hover recolor); unset icons keep the positional cycle. (4) **Impact ("The harvest")**: `badge` on `shared.impact-metric`, new `shared.outcome-item`, `outcomes` + `photos` (multi-image media) on `blocks.impact`; data migration moved the mis-seeded "From 2026" from `number` into `badge` and set real numbers; four outcome texts seeded; first two uploaded photos replace the bundled placeholders per slot. (5) **Partners ("Stronger together")**: `description`, `allPartnersLabel`, repeatable `categories` (new `shared.partner-category`: title + text) on `blocks.partners`; four category cards seeded; dormant `allPartnersLink` now renders (with label) only when set; `index.astro` populate gained the missing `[categories]` line; **marquee now sources from the real `partner` collection** (`getCollection('partners')`, alphabetical, text chip when no logo) — the block's `logos` list acts as manual override, fictional wordmarks only when no partners exist; the set repeats until ≥8 chips so the `-50%` loop has no gaps with few partners. **Gotcha (memorized)**: Strapi 5.47 REST PUT of a dynamic zone 400s ("Invalid key __component at blocks") unless `__component` is the *first* key of each block — GET serializes it last, so fetch-modify-put must rebuild blocks as `{'__component': …, **rest}`. All verified via flip-tests through the dev server + passing production builds. Merged to `main`, branch deleted.
- 2026-07-06 — **Global typography + internal PageHeader banners (landing vibe site-wide)**. Typography: light-mode tokens in `themes/default.css` repointed to the landing palette (`--foreground` → `ek-ink` #15323a, `--foreground-secondary`/`--foreground-muted` → `ek-muted` #54666c — dark mode untouched) so default/prose text matches the landing everywhere; `body` rule in `global.css` states `font-family: var(--font-sans)` explicitly (headings were already Playfair via the base h1–h6 rule). `PageHeader.astro` (existed from the block-system feature in the old slate/teal look) rebuilt to the current landing aesthetic: dark `ek-900` panel with the hero's radial teal glow + faint bwabwai leaf, `pt-40 pb-16` clearing the floating pill navbar, condensed lime eyebrow, white→lime gradient Playfair h1, lime→teal tick, `#cfe0db` description; gained `backHref`/`backLabel` props and a default slot for meta rows. Seven detail pages converted to `floatingHeader` + `<PageHeader>` (pillars/[slug], projects/[slug], resources/[id], blog/[id], events/[id], news/[id], our-partners/[id]) with back links, dates, status/location pills, language toggles, and the partner logo tile (white ring on dark) moved into the banner; the five index pages (already on PageHeader) plus all converted pages normalized to a `mx-auto max-w-7xl px-8 py-12` container with prose constrained to `max-w-3xl`. Section headings on touched pages (Objectives / Impact / Voices / Programs / Associated Projects) swapped Buffalo `font-accent` eyebrows for landing-style condensed eyebrows + `ek-800→ek-500` gradient serif h2s; the project metrics panel went `bg-slate-900` → `ek-900` with glow. Not migrated: `about`/`contact`/`404` remain on `BaseLayout` (sticky header, no banner) — they inherit the new tokens only. `/news/[id]` verified by pattern (no published news entries at the time); all other routes verified live through `astro preview`. Branch `feature/global-typography-page-headers`.
