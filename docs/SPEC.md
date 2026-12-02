# Project specification

The current description of the portfolio site at **david-krapka.eu**. This file is the single source of truth for scope, requirements and technical approach. Background and reasoning from the brainstorming are in the [product and design brief](portfolio-brief.md); project facts are tracked in [content and case studies](content-and-case-studies.md); the approved design is in [docs/design/](design/README.md); delivery stages are in [milestones](MILESTONES.md).

Status: launched 9 November 2026 at [david-krapka.eu](https://david-krapka.eu) (milestone 6). Statements marked **proposal** need confirmation; everything else is confirmed by the user or by the approved mockups.

## Purpose and users

A personal portfolio for David Křapka, positioned as a **product-minded engineer**. It should show product thinking, engineering and a personal brand to two audiences:

| Audience | Needs to learn | Main path |
| --- | --- | --- |
| Hiring managers, recruiters, technical and product leads | Focus, experience, contribution inside a team, how decisions are made | Hero → Kultomat case study → Experience / CV → “Hiring?” |
| Potential clients (an invitation to talk only while the trade is suspended; David accepts no paid work until the IČO is active, [LEG-001](#legal-requirements)) | Can he understand a brief, deliver and communicate? | Relevant client project → Approach → Contact |

Success (qualitative, from the brief): a visitor can say in their own words what David does, find a relevant project, tell his contribution apart from team or AI work, and reach contact details without help.

## Scope

### First release

- **Landing page** in English and Czech, built to the [approved mockups](design/landing-page.md): hero, Selected work, How I think & build, the family of toolkits (added 2 December 2026), Experience, About, Contact, footer. Static version built in milestone 3 (placeholders listed by `pnpm placeholders`); motion follows in milestone 4.
- **Kultomat case study** (long form) and **short pages** for Eucal, Vladan Vaněk and UpVideo, once their facts are verified. Short client projects get their own pages only if there is enough verified material; otherwise their cards link to the live site (decided 5 November 2026).
- **Systerna** as the labelled “In progress” card, linking to its long-form case study (published 19 November 2026 at David's request; until then a card only, without a page).
- **Emplifi** inside the Experience section, with confirmed role and dates.
- **Contact** via email links (separate subjects for roles and projects; the project link is an invitation to talk, see [LEG-001](#legal-requirements)), LinkedIn and GitHub.
- **Privacy notice** in both languages, linked from every footer ([LEG-003](#legal-requirements)).
- **CV** as a downloadable PDF, English only (both languages link to the same file; decided in milestone 6).
- Motion as designed, with reduced-motion support and a pause control. Built in milestone 4 ([Motion](design/motion.md#implementation-decisions-milestone-4)); device checks and the feel sign-off are part of the pre-launch review.
- Search and sharing basics: titles, descriptions, Open Graph images, sitemap, `hreflang`, canonical URLs.

### Out of scope for the first release

Blog, Playground, services catalogue, prices, rates, terms or availability claims for paid services (until the trade is active again, [LEG-001](#legal-requirements)), contact form, newsletter, CMS, comments, analytics with cookies, and dark mode. Each can be reconsidered after launch.

## Important workflows and requirements

### Navigation and structure

- One landing page with anchor navigation: Work · Approach · About · Contact (desktop) and a menu button (mobile). The mobile menu panel has a first proposal in [Shell components](design/shell-components.md).
- Every project card is a real link. Every section offers a path to work, CV or contact.
- A language switcher on every page links to the same page in the other language. Its position still needs design.

### URLs

| Page | English | Czech |
| --- | --- | --- |
| Landing | `/` | `/cs/` |
| Case study | `/work/<slug>/` | `/cs/work/<slug>/` |
| CV | `/cv/david-krapka-cv.pdf` | same file |
| Not found | `404` | `404` (bilingual text) |

Slugs: `kultomat`, `eucal`, `vladan-vanek`, `upvideo`. Canonical host is `https://david-krapka.eu`; `www` redirects to it permanently.

### Accessibility (required)

- WCAG 2.2 AA. Semantic landmarks, one H1 per page, logical heading order, `lang` set correctly per language.
- All decorative glyphs and animations are `aria-hidden`; their meaning is present as text.
- Visible focus on every interactive element (see [focus rule](design/visual-system.md#focus)); full keyboard use including the mobile menu.
- Motion: reduced-motion support, a pause control for looping animation (WCAG 2.2.2) and a flash check (2.3.1). Details in [Motion](design/motion.md).
- Text contrast at least 4.5:1; pink and yellow-on-paper are never used for text.
- Works at 320 px width and 200 % zoom without horizontal scrolling.

### Performance (targets, measured on a mid-range phone profile)

- Largest Contentful Paint ≤ 2.0 s in lab tests, ≤ 2.5 s at the 75th percentile for real visitors.
- Cumulative Layout Shift ≤ 0.05; Interaction to Next Paint ≤ 200 ms.
- Lighthouse mobile: Performance ≥ 95; Accessibility, Best Practices and SEO 100.
- Fonts self-hosted, subset to the characters the site uses (Latin and Czech), total font payload ≤ 150 KB (about 57 KB per page since [0010](decisions/0010-subset-fonts-to-site-characters.md)).
- No third-party requests on page load.

### Content honesty (required)

- No square-bracket placeholders (`[Role]`, `[20XX]`) on the published site. An automated check fails the build for production when any remain.
- Every case study states David's role, collaborators and the share of AI assistance, following the structure in [content and case studies](content-and-case-studies.md#proposed-shared-case-study-structure).
- Screenshots are authentic and approved for publication, with written permission from the client and from any identifiable person shown ([LEG-006](#legal-requirements)).

### Failure cases

- JavaScript disabled or failed: all content, links and navigation still work (static HTML); only motion and the mobile menu's enhanced behaviour are lost. The mobile menu button is a link to the footer navigation until JavaScript replaces it with the real button (milestone 2).
- Unknown URL: bilingual 404 page with links to both landing pages.
- Missing translation: the build fails rather than shipping a page with missing strings.

## Data and trust boundaries

- The site is fully static. It has no server code, database, forms, accounts or user input.
- It sets no cookies, stores nothing on visitors' devices and loads no third-party scripts, fonts or embeds in the first release ([LEG-005](#legal-requirements)). No analytics at launch (decided 9 November 2026, milestone 6 decision 4). Since 15 November 2026 visits are counted server-side only: Cloudflare's daily count of page requests, read by David's monitoring tool Systerna, with no script, unique-visitor figure or breakdown ([0014](decisions/0014-server-side-page-request-counts.md), [LEG-010, LEG-011](#legal-requirements)). Any client-side measurement needs legal planning again.
- The only personal data processed on the site itself is what Cloudflare handles for each request (IP address, user agent), plus emails people send and collaborators named in case studies. The privacy notice covers it ([LEG-003](#legal-requirements)); Cloudflare is the processor ([LEG-004](#legal-requirements)).
- Email links expose a public address; spam is an accepted risk. The address must be one David is happy to publish.
- Security headers are set by the host through `public/_headers`: HSTS (two years, `includeSubDomains`, deliberately without `preload` at launch because preload is hard to undo), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin` and frame protection. Because `includeSubDomains` forces HTTPS on every subdomain, no subdomain may be served over plain HTTP. Checked during the DNS move: the mail web hosts serve HTTPS; `autodiscover` and `autoconfig` answer only over HTTP, which mail clients use and browsers do not. The Content-Security-Policy is split: Astro's `security.csp` emits a `<meta>` policy with hashes for every inline style and script (`default-src 'self'`, no third parties), and the header adds `frame-ancestors 'none'`, which a `<meta>` policy cannot carry.

## Legal requirements

From the [legal planning audit of 4 November 2026](audits/2026-11-04/legal-planning.md) (Planning mode; not legal advice, and not a statement that the site complies). Requirements keep their audit IDs. Each is checked again in the Pre-launch audit in milestone 6.

**Operator facts (David, 4 November 2026):** a natural person in the Czech Republic with an IČO whose trade licence is suspended while on social-security support; the site offers no paid work for now and is a showcase and job search; the public email address is `hello@david-krapka.eu`, an alias to be set up at Active24 (decided 5 November 2026); no client contract or NDA restricts showing past work.

| ID | Requirement | When |
| --- | --- | --- |
| LEG-001 | **Decided (accepted risk, [0008](decisions/0008-keep-project-invitation-while-trade-suspended.md)):** the “Have a project?” card and “Start a project →” link stay as an invitation to talk, as in the mockups. While the trade licence is suspended, David accepts no paid work, and the site gives no prices, rates, terms or availability claims. Revisit when the IČO is reactivated or before the first paid job. | Copy in milestone 3; revisit on IČO reactivation |
| LEG-002 | When David accepts paid work or the site offers services as an entrepreneur: name, place of business (*sídlo*), IČO and registration note in the footer of every page (Civil Code § 435). Decide early whether the place of business is a home or a separate business address. Reserve a footer slot in the shell. | Slot in milestone 2; content on IČO reactivation |
| LEG-003 | Bilingual privacy notice (`/privacy/` and `/cs/privacy/`), linked from every footer: controller and contact, purposes and lawful basis, Cloudflare as processor, transfers outside the EEA, retention, rights, right to complain to ÚOOU. Needs the public email address. Text in `src/content/privacy-notice.ts` (milestone 6 PR D), approved by David on 9 November 2026. Since 15 November 2026 it also describes the server-side page request count ([0014](decisions/0014-server-side-page-request-counts.md)), published before Systerna stores the first figure. | Page route and footer link in milestone 2; text in milestone 6 |
| LEG-004 | Private dated record of the accepted Cloudflare Self-Serve agreement and Data Processing Addendum versions. Keep Workers logs and observability off unless the privacy notice covers them. The token that reads the page request count has read permission only; Web Analytics' automatic beacon setup stays off. | Before launch |
| LEG-005 | The site stores nothing on visitors' devices: no cookies, `localStorage`, `sessionStorage` or IndexedDB, including for the pause control. This is why no cookie banner is planned. Cloudflare features that set cookies stay off. | Milestones 2 and 4 acceptance checks |
| LEG-006 | Written permission per project for names, logos, screenshots and quotes; permission from any identifiable person shown (Civil Code § 84–85) or blur or crop them; ask named collaborators first. Record the date and form of each permission in the project card. **Decided (accepted risk, [0012](decisions/0012-skip-permission-requests-for-case-studies.md)):** for the four case study projects, whose clients and people are David's relatives or friends, no permissions are requested and no entry is needed; the decision is the record. Revisit for any other project or person. | Before each case study is published (milestone 5); revisit as 0012 says |
| LEG-007 | Portrait photo with documented rights; CV PDF and images free of personal data you do not want public; EXIF and location metadata removed from committed images. | Milestone 6 |
| LEG-008 | The three fonts are under SIL OFL 1.1. Ship each font's `OFL.txt`, or verify that the served font files keep copyright and licence in readable metadata. | Milestone 2 |
| LEG-009 | Add a `LICENSE` file (code) and a content note (texts, case studies, images and CV: all rights reserved). Keep a one-page private record of processing, with a “Visit statistics” entry since 15 November 2026 ([0014](decisions/0014-server-side-page-request-counts.md)). | Milestone 6 |
| LEG-010 | Visit statistics read nothing that tells visitors apart: no unique-visitor (IP) count, which may need consent under ePrivacy Art 5(3) / § 89(3) ZEK on the EDPB's reading ([legal planning, 15 November 2026](audits/2026-11-15/legal-planning.md)). Revisit when the EU exemption for first-party audience measurement becomes law. | Before Systerna reads the figures; on revisit triggers in [0014](decisions/0014-server-side-page-request-counts.md) |
| LEG-011 | Visit statistics stay daily site-wide totals: no IP addresses, user agents or per-path, per-country, per-referrer or per-hour counts are stored or shown without a new legal review. | Whenever the statistics change |

Out of scope by the audit's reasoning, to be re-checked if the facts change: consumer-contract and marketing-communication rules (nothing is sold or sent), the Czech accessibility act (a personal portfolio and micro-enterprise exemption; WCAG 2.2 AA remains a product requirement), and information-society-service duties. Not covered by the audit: social-security, tax and employment questions.

## Technical approach

Built with the [AI starter pack](https://github.com/Phunkhouse/ai-starter-pack): core templates, the tooling conventions of its Next.js recipe adapted to Astro, and its CI strategy (Budget-conscious at first, Standard since 19 November 2026). Reasons are in [decision records](decisions/README.md).

| Area | Choice | Status |
| --- | --- | --- |
| Framework | Astro 7, strict TypeScript, generated with `create astro`. No client JavaScript by default; scripts or islands only where behaviour needs them. | Confirmed ([0006](decisions/0006-astro-static-site.md)) |
| Rendering | Fully static (`output: 'static'`, build to `dist/`), no server runtime | Confirmed ([0006](decisions/0006-astro-static-site.md)) |
| Package manager and runtime | pnpm (pinned with `packageManager`), Node from `.nvmrc` (recipe default 26 LTS) | From recipe |
| Styling | Astro component-scoped styles plus global design tokens as CSS custom properties; no Tailwind; Sass only if a real need appears | Confirmed ([0006](decisions/0006-astro-static-site.md)) |
| Fonts | Rubik 900, Sora 400/600/700, Space Mono 400/700, committed as one site-subset `woff2` per weight ([0010](decisions/0010-subset-fonts-to-site-characters.md)) and loaded with the Astro Fonts API local provider; OFL licences served from `/fonts/licenses/` | Confirmed ([0009](decisions/0009-self-hosted-font-files.md)) |
| Languages | English (default, `/`) and Czech (`/cs/`) with Astro i18n routing; typed dictionaries in `src/i18n/` so a missing key fails type checking | Confirmed ([0005](decisions/0005-bilingual-routing.md)) |
| Case study content | MDX files in an Astro content collection, one per project and language; a schema enforces role, collaborators and AI share; drafts are built on preview branches only | Confirmed ([0011](decisions/0011-case-studies-as-mdx-collection.md)) |
| Images | Optimised at build time: case study screenshots through the `Figure` MDX component (Astro `<Picture>`, AVIF and WebP, fixed dimensions, `sizes`, required `alt`) | Confirmed (milestone 5) |
| Formatting and linting | Prettier (`semi: false`, `singleQuote: true`), ESLint flat config with `@eslint/js`, `typescript-eslint` and `eslint-plugin-astro` | From recipe |
| Tests | Playwright for smoke, navigation, reduced-motion and accessibility checks (with axe), against the built site served by `wrangler dev`. Vitest only when there is logic worth unit testing. | Confirmed (milestone 2) |
| CI | GitHub Actions, **Standard**: every PR update runs the full suite, drafts included | Confirmed ([0015](decisions/0015-standard-ci.md), superseding [0002](decisions/0002-budget-conscious-ci.md)) |
| Hosting | Cloudflare Workers static assets (no Worker script), deployed by Workers Builds: production from `main`, preview URLs for branches; `wrangler.jsonc` and `public/_headers`. Since launch `workers_dev` is off, so production answers only on the domain; `workers.dev` preview URLs stay and Cloudflare sends `X-Robots-Tag: noindex` on them by itself | Confirmed ([0007](decisions/0007-cloudflare-workers-hosting.md); launch details decided 5 November 2026) |
| Search basics | Canonical and `hreflang` links from `src/i18n/routes.ts`; `sitemap.xml` from a static endpoint (`src/pages/sitemap.xml.ts`) using the same routes and published-case-study helper, so drafts never appear in production; `robots.txt` allows all; Open Graph tags from `BaseLayout`, with a site-wide preview image per language (`public/og/`) wherever a page has no image of its own; favicons, app icons and `site.webmanifest`; JSON-LD `Person` on the landing pages. No sitemap dependency | Confirmed (milestone 6) |
| Licence | Code under MIT (`LICENSE`); texts, images, portrait, CV and docs all rights reserved (`CONTENT-LICENSE.md`); fonts under OFL | Confirmed ([0013](decisions/0013-mit-code-and-reserved-content.md)) |
| Domain and DNS | `david-krapka.eu`, registered at Websupport. DNS moved to Cloudflare on 9 November 2026 (needed for the apex), with the Active24 mail records (MX, SPF, DKIM, DMARC) copied exactly and DNSSEC re-enabled with Cloudflare's key. The apex is a Custom Domain of the Worker; `www` redirects to it with a Cloudflare redirect rule (301); Always Use HTTPS is on. Mail must keep working. | Confirmed ([0007](decisions/0007-cloudflare-workers-hosting.md)) |
| Repository | `git@github.com:Phunkhouse/david-krapka.git`, public, default branch `main` | Confirmed |

### Commands

`pnpm dev`, `pnpm build`, `pnpm preview`, `pnpm format`, `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:e2e` (Playwright against `wrangler dev`), and `pnpm verify` running format check, lint, typecheck and build in sequence. `AGENTS.md` lists every command.

### Local and cloud differences to document

macOS locally versus Ubuntu in CI; Playwright browser version tied to the installed package; Playwright runs in the official container in CI and with a locally installed Chromium on macOS; fonts are committed to the repository ([0009](decisions/0009-self-hosted-font-files.md)), so builds need no network.

## Known limitations and risks

- **Mail depends on the Cloudflare zone.** The mail records were copied record by record during the DNS move and tested; any later DNS change must keep them DNS only (not proxied) and unchanged.
- **Draft case studies** are never built on `main` (`pnpm check:drafts`); new projects start as drafts.
- **Looping motion** carries accessibility risk; the pause control is built, and the flash analysis measured no flashes (a certified check was skipped, milestone 6 decision 12).
- **Trade suspension (accepted risk, [LEG-001](#legal-requirements)).** The “Have a project?” invitation sits in a grey area while the trade licence is suspended; the legal classification and the conditions of David's social-security support are unresolved and outside the audit's scope. David accepted the risk on 4 November 2026 on the basis that it is only an invitation to talk ([0008](decisions/0008-keep-project-invitation-while-trade-suspended.md)).
- **Static output** rules out middleware-based language detection; visitors choose the language themselves.
- **Branch protection** is technically enforceable because the repository is public. If it becomes private, rulesets need a paid GitHub plan.

## Planning and open questions

Delivery order and acceptance checks are in [MILESTONES.md](MILESTONES.md). Open questions, in the order they block work:

| Blocks | Question |
| --- | --- |
| Milestone 2 | Business identification in the footer ([LEG-002](#legal-requirements)): which place of business will be published when the IČO is active? Needed to size the footer slot. |
| Milestone 2 | Mobile menu and language switcher: first proposal on the canvas and in [Shell components](design/shell-components.md); David to iterate. Pause control: ~~placement and behaviour~~ decided 5 November 2026 ([Motion](design/motion.md#implementation-decisions-milestone-4)). |
| Milestone 3 | ~~Mobile hero intro, reduced-motion hero, Experience in the navigation~~ decided 4 November 2026 ([Landing page](design/landing-page.md#implementation-decisions-milestone-3)). |
| Milestone 3 | ~~Tablet layout (720–1100 px)~~ built from the proposal in [Visual system](design/visual-system.md#breakpoints-proposal) and accepted by David on the previews, 5 November 2026. |
| Milestone 5 | ~~Case study page design; Czech translations; Systerna~~ decided 5 November 2026: designed on the canvas, both languages ship together, Systerna stays a card in progress. Whether each client project keeps a short page or links out is decided when David fills its card (milestone 6). |
| Milestone 6 | ~~Public email address, LinkedIn and GitHub URLs, CV content and languages; final role title, availability statement and audience order; analytics at launch~~ decided in milestone 6: `hello@david-krapka.eu`, English CV, “product-minded engineer” with hiring first and no availability line, no analytics ([checklist](milestone-6-checklist.md)). |

## Design

Approved visual and interaction decisions are in [docs/design/](design/README.md), taken from the [Personal Portfolio mockups](https://claude.ai/artifact/4ZHRJaJupE3YgvXMZrBdk5) canvas. Summary of constraints that affect this specification: a three-ink print identity (blue, yellow, pink on off-white), Rubik / Sora / Space Mono, a print-drum hero cycling *Think. Make. Rethink.*, looping decorative motion that must stay optional, and an English and a Czech landing page.
