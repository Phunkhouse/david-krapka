# Code cleanup audit: david-krapka

- Date: 2026-12-03
- Scope: repeat audit of the application source in `src/` (pages, layouts, components, i18n, content helpers, styles), the check scripts in `scripts/`, `public/`, `astro.config.mjs` and `package.json`. The focus is everything changed since the previous cleanup audit (`b08f370`): the fixes for CLN-001 to CLN-008 (#48, #49), the removed Selected work intro (#51), the new Family section (#52, #53) and the desktop hero height fix (`bcca710`). The rest of the tree was swept again for reachability. Playwright tests were read only to find consumers and existing coverage. Case study MDX text, `docs/` (except where a doc states a design rule a finding relies on) and `.github/workflows/` (covered by the test and CI audit) are out of scope.
- Audited project commit: `bcca7109ec98df9290827e24a9bbc3b69f8f2ff7` (branch `fix/hero-height-and-highlight`, clean before this report)
- Toolkit commit: `3bd41efd692c03322a4306a3f7560df1612caa1d` (`ai-audit-toolkit`, resolved through the skill symlink)
- Toolkit working tree: modified: one untracked `.claude/` directory; no tracked skill, reference or template file differs from the commit
- Previous audit: `docs/audits/2026-11-19/code-cleanup.md` (2026-11-19, at `b08f370`)
- Evidence sources and access limitations: source reading; `git log` and `git diff b08f370..HEAD`; scripted searches for consumers of every design token and component; targeted searches for repeated patterns (section wrappers, focus rules, highlight headings, new-tab links, slug-keyed asset lookups, hard-coded URLs and sizes). Subfloor's consumer rules were read from GitHub (`Phunkhouse/subfloor` `main` at `f691a417384f38a583d446aee0e880227fc37e6a`, 2026-12-03); Subfloor is not installed in this project. No build or test was run for this audit (every finding is proven from source). There is no published API or outside consumer: the site is a static build deployed by Cloudflare Workers Builds.

## Executive summary

All eight findings of the previous audit are fixed in #48 and #49, and the fixes hold: one locale helper, one card loop, shared section links, a global text swap utility, one landing page component, recursive `readdirSync` walks, merged CSS rules and corrected comments.

The new findings are all **Low** and come from code added since then, mostly the Family section:

- The Family section hard-codes the GitHub profile URL that `src/content/profiles.ts` already owns (CLN-009).
- The desktop hero subtracts a hard-coded 96 px header height. The same coupling, then at 76 px, caused the bug fixed in the audited commit (CLN-010).
- The Family heading marks its highlighted word with a different dictionary shape than About, and that shape fails silently if the copy drifts (CLN-011).
- The Family card on yellow paper is chosen by position, while the design ties it to the Starter Pack (CLN-012).

CLN-009, CLN-011 and CLN-012 are one small change in `Family.astro` and the dictionaries. None of the findings blocks a release.

| Severity | Confirmed | Suspected |
| --- | ---: | ---: |
| Critical | 0 | 0 |
| High | 0 | 0 |
| Medium | 0 | 0 |
| Low | 4 | 0 |

## Release blockers

None.

## Coverage log

| Area or component | Coverage (reviewed, sampled, skipped) | Evidence or sampling method | Limitation or reason skipped |
| --- | --- | --- | --- |
| Previous findings CLN-001 to CLN-008 | Reviewed | Each location re-read at `bcca710`; `git diff b08f370..HEAD` | — |
| Family section (`Family.astro`, `src/assets/family/`, `home.family` in both dictionaries) | Reviewed | Read in full, including its script and styles; compared with `docs/design/landing-page.md` and `docs/design/motion.md` | — |
| Landing page assembly (`HomePage.astro`, both `index.astro` routes, `Work.astro`, `projects.ts`) | Reviewed | Read in full | — |
| Shell (`Header`, `Footer`, `LanguageSwitcher`, `PauseControl`, `BaseLayout`) | Reviewed (changed parts, header sizing, menu script), sampled (other styles) | Diffs since `b08f370`; header height chain traced | — |
| Hero, Approach, About, Contact, Experience | Sampled | Diffs since `b08f370`; targeted comparisons of `.inner`, `:focus`, `.highlight` and scripts | Full rule-by-rule style comparison not repeated |
| i18n (`index.ts`, `routes.ts`, `en.ts`, `cs.ts`) | Reviewed (changed parts) | Diffs; `family`, `work` and `about` keys checked against their consumers | Full dictionary key usage sweep not repeated; `cs.ts` keys are type-checked against `en.ts` |
| Styles (`tokens.css`, `global.css`, `print.css`) | Reviewed | Script counting `var(--token)` uses outside `tokens.css` | — |
| Scripts | Reviewed (the three check scripts changed by #49), skipped (asset generators) | Read in full | Generators unchanged since the previous audit |
| Public files, dependencies, `astro.config.mjs` | Reviewed | Unchanged since `b08f370` (`git diff --stat`) | — |
| Case studies (`src/content/case-studies/`, case study components) | Skipped | No changes since `b08f370` (`git diff --stat`); the previous audit covered them | — |
| Subfloor applicability | Reviewed | Consumer rules at `f691a41`, compared with `Header.astro` and `Button.astro` | Subfloor's browser support for that revision was not checked |

## Findings

### CLN-009: The Family section hard-codes the GitHub profile URL

- Severity: Low
- Confidence: High
- Status: Confirmed
- Priority: Now
- Previous finding: none
- Location: `src/components/landing/Family.astro:113`; `src/content/profiles.ts:1-8`
- Evidence: `profiles.ts` exports `profiles.github = 'https://github.com/Phunkhouse'` and describes itself as the shared source of public contact details ("shared by the contact section and the schema.org data"). `Family.astro:113` writes the same URL as a literal for the "Meet the family on GitHub" button. No other source file repeats it. The toolkit sites (`phunkhouse.github.io/<slug>`, `Family.astro:31`) are a different address and are not duplicated anywhere.
- Impact: If the GitHub account is renamed or moved to an organisation, the contact section and schema.org data follow `profiles.ts` but the Family button keeps the old address. `landing.spec.ts` asserts the literal too, so the test would not catch the drift.
- Remediation: Import `profiles` in `Family.astro` and use `profiles.github`. Extend the `profiles.ts` header comment to name the Family section.
- Verification: `pnpm typecheck`, `pnpm build`; the landing HTML in `dist/` is unchanged. `pnpm test:e2e landing.spec.ts` (the family test checks the button's `href`).

### CLN-010: The desktop hero hard-codes the header's height

- Severity: Low
- Confidence: High
- Status: Confirmed
- Priority: Next
- Previous finding: none
- Location: `src/components/landing/Hero.astro:352-355`; `src/components/Header.astro:228-235`
- Evidence: From 720 px the hero's `min-height` is `clamp(600px, calc(100svh - 96px), 824px)`, so that header and hero together fill one screen. The header has no set height. Its 96 px come from `padding-block: 24px` around the 48 px mark (`Header.astro:229,233`), the tallest item in the bar (the desktop language switcher is 34 px, `LanguageSwitcher.astro:69`). The hero comment asks maintainers to "keep the two in step". The audited commit `bcca710` fixed exactly that drift: the hero subtracted 76 px while the header was 96 px, so the hero ran 20 px below the fold. No test checks that the hero fits the screen (no viewport-height or bounding-box assertion in `tests/e2e/`).
- Impact: Any change to the header's padding, mark size or content height silently breaks the "one screen" layout again. It already happened once and was found by eye.
- Remediation: Give the value one owner. Either:
  - Add a `--header-height` custom property (96 px from 720 px) in `tokens.css`, set it as the header's `min-height` from 720 px, and use it in the hero's `calc()`. Or:
  - Keep the literal and add a Playwright check at 1440 × 900 that the hero's bottom edge equals the viewport height. This also catches drift that the token cannot, such as header content taller than 96 px.
  The token plus the test is the most robust; the test alone is the smallest change.
- Verification: `pnpm build`; at 1440 × 900 and 1280 × 720 the hero ends at the bottom of the viewport. `pnpm test:e2e shell.spec.ts landing.spec.ts`. Below 720 px nothing changes.

### CLN-011: Two dictionary shapes for a highlighted word in a heading

- Severity: Low
- Confidence: High
- Status: Confirmed
- Priority: Now
- Previous finding: none
- Location: `src/components/landing/Family.astro:43,58-62`; `src/i18n/en.ts:101-103`, `src/i18n/cs.ts:97-98` (Family); `src/components/landing/About.astro:10,53`, `src/i18n/en.ts:223-224` (About)
- Evidence: Both headings show one whole word on the yellow highlight. About stores its title as a three-part tuple, `['Playful by design. ', 'Serious', ' about the work.']`, so the highlight is part of the data and cannot disagree with it. Family stores `title` plus a separate `highlight` and splits at render time: `const [before, after] = family.title.split(family.highlight)`. If a later copy edit changes the title but not `highlight` (or the other way round), `split` returns the whole title, `after` is `undefined`, and the heading renders the title followed by the highlight word again, with no build error. Other build-time lookups in this section fail loudly instead (`logoFor`, `Family.astro:19-27`). The hero and Approach use a third form, `startsWith(hero.highlight)`, but that marks a fragment of a word ("Re" in Rethink) and is a different rule, so it stays.
- Impact: Two conventions for one rule; the Family form is the one that can fail silently, in either language.
- Remediation: Store the Family title as a tuple like About (`title: ["It's all about ", 'family', '']`, Czech `['', 'Rodina', ' je základ']`), drop `highlight` and the `split`. `cs.ts` is type-checked against `en.ts`, so both languages must follow.
- Verification: `pnpm typecheck`; `pnpm build` and compare the Family heading HTML in both languages before and after (identical text, same `.highlight` span). `pnpm test:e2e landing.spec.ts` (checks the heading text) and a visual check that the highlight still sits under the heading as fixed in `bcca710`.

### CLN-012: The yellow Family card is chosen by position, not by toolkit

- Severity: Low
- Confidence: High
- Status: Confirmed
- Priority: Now
- Previous finding: none
- Location: `src/components/landing/Family.astro:78,290-293`
- Evidence: The template adds `paper-yellow` when `index === 1`. The design ties the colour to the toolkit, not the place: "The Starter Pack, which calls on the others, is on yellow paper" (`docs/design/landing-page.md`, Family section), and the style comment says "The Starter Pack card keeps its yellow paper". Today the Starter Pack is second in both dictionaries, so the output is right. Approach uses the same `index === 1` expression, but there the design asks for the middle column, so position is the rule and that one is correct.
- Impact: The order follows "order of appearance in a project" and lives in two dictionaries. If a toolkit is added before the Starter Pack, or the order changes, the yellow moves to the wrong toolkit silently. The landing test pins the names in order but not the colour.
- Remediation: `tool.slug === 'ai-starter-pack' && 'paper-yellow'`. Optionally add a `featured`-style flag in the dictionary instead, if a second highlighted toolkit is ever wanted.
- Verification: `pnpm build`; the Family HTML is unchanged. Visual check at 390, 768 and 1440 px.

## Code cleanup assessment

| Priority and finding | Proposed change | Expected benefit | Effort and regression risk | Verification |
| --- | --- | --- | --- | --- |
| Now · CLN-009 | Use `profiles.github` in `Family.astro` | The GitHub address changes in one place | Trivial; no output change | `dist/` landing HTML unchanged; landing E2E |
| Now · CLN-012 | Pick the yellow card by slug | Yellow follows the Starter Pack if the order changes | Trivial; no output change | `dist/` unchanged; visual check |
| Now · CLN-011 | Family title as a tuple like About | One convention; no silent duplicated word | Low effort (two dictionaries, three template lines); low risk, types catch both languages | typecheck, heading HTML diff, landing E2E |
| Next · CLN-010 | One owner for the desktop header height and/or a fit-to-screen test | The "one screen" hero cannot drift silently again | Low effort; low visual risk if the header gets a `min-height` | Hero bottom edge at 1440 × 900 and 1280 × 720; shell and landing E2E |

CLN-009, CLN-011 and CLN-012 fit in one small commit to `Family.astro` and the dictionaries, with an unchanged `dist/` except attribute order. CLN-010 deserves its own commit with the new test.

### Shared UI candidates

| Pattern and locations | Shared intent and intentional variants | Adoption decision and rationale | Effort, risk and verification |
| --- | --- | --- | --- |
| Focus targets without a ring: `tabindex="-1"` plus `:focus { outline: none }` on 7 landing sections (`Hero`, `Work`, `Approach`, `Family`, `Experience`, `About`, `Contact`), `main` (`BaseLayout.astro:148`) and `#footer-nav` (`Footer.astro:134`) | One rule: elements that are focused only by in-page links or the skip link show no ring. Every element with `tabindex="-1"` in `src/` has the rule, and Family copied it in #52. No variants | **Later: share as one global rule** (`[tabindex='-1']:focus { outline: none; }` in `global.css`, with the reason). Not a finding: the copies agree, and a forgotten copy only shows an extra ring. Do it the next time a section is added | Low effort; `[tabindex='-1']:focus` (0,2,0) beats the global `:focus-visible` (0,1,0) as the scoped rules do now. Verify header-link and skip-link focus in `shell.spec.ts`; keyboard Tab still shows rings on links and buttons |
| Section content wrapper `.inner`: Work, Approach, Family, Experience, About, Contact | Same `max-width: var(--content-max)`, `margin-inline: auto` and `var(--pad-section)` block padding. Gap differs per section, and the roller sections (Experience, Contact) use their own inline padding (`20px`, then 48 px or `--gap-m`) to clear the rollers | **Keep local.** Only three declarations are shared; a utility class would still leave each section to set gap and padding. Revisit if the content width or section padding rule changes | — |
| Mobile menu (`Header.astro:99-150,389-391`): own panel, Escape handling, `inert` on `main` and `footer`, scroll lock by `html.menu-open { overflow: hidden }`, no-JS fallback link | Subfloor `MobileNav` (`placement="top"`) covers this, per its consumer rules at `f691a41`. Checks: Astro rendering layer passes; component covered passes; browser support not verified; acceptance of pre-1.0 upgrade terms is the owner's decision. The project has no component kit; Subfloor is not installed | **Keep local for now; reconsider with Subfloor when the menu next needs work.** The current menu is small, tested (`shell.spec.ts` mobile menu and skip-link tests) and fixed for WEB-002. Adoption needs `@subfloor/core/base.css`, restyling the kit to the print look, and the global `* { margin: 0 }` reset (`global.css:11-13`) moved into a layer, as Subfloor's rules require. The kit's own checklist includes iOS scroll locking, which `overflow: hidden` on `html` may not give (see Not verified) | If adopted: re-run `shell.spec.ts`, check CSP hashes for the kit's script, keyboard and focus return, and scroll locking on a real iPhone |
| Pill CTA: `Button.astro`, mobile `.menu-cta`, Family's GitHub button | Family uses `Button` (`variant="secondary"`). `.menu-cta` stays as decided in the previous audit | **Keep** (previous decision holds). Subfloor `ButtonLink` would also cover these, but only alongside a wider adoption | — |
| Hard offset shadows in Family (`5px 4px`, `8px 7px`, `8px 8px`, `12px 12px` pink) | Sizes per element and breakpoint, as `visual-system.md` allows | **Keep local**, as decided in the previous audit | — |
| Slug-keyed asset lookup: `previewFor` (`projects.ts:13-21`) and `logoFor` (`Family.astro:15-27`) | Same shape (eager glob, lookup by slug, throw with a fix hint), different folders and types | **Keep local.** Two short, clear copies; a shared helper would need generics for little gain | — |
| Pink copy behind a mark: `.misregister` (text, `print.css`), Family logo tiles (SVG, two `<Logo>` layers), About portrait (masks) | Same print metaphor, three media that need different techniques | **Keep local** | — |

## Previous findings

The previous report has no `Remediation log` rows; each finding was checked against the code at `bcca710`.

| Previous ID | Current ID, if active | State (fixed, still open, regressed, not verified) | Evidence |
| --- | --- | --- | --- |
| CLN-001 | — | fixed | `localeOf()` in `src/i18n/index.ts:14-16`, used by `t()`, `BaseLayout`, both landing and privacy routes; `PrivacyNotice` takes `locale: Locale` and indexes `notices[locale]` (#48) |
| CLN-002 | — | fixed | `landingCards()` in `projects.ts:48-58` used by `cardFor()` and `Work.astro`; one card loop with `card--progress` (#49) |
| CLN-003 | — | fixed | `sectionLinks()` in `routes.ts:42-50`, used by `Header.astro:15` and `Footer.astro:23` (#48) |
| CLN-004 | — | fixed | `.text-long` / `.text-short` in `global.css:102-116`; no local copies left (#49) |
| CLN-005 | — | fixed | BaseLayout comment now says landing and privacy pages; `visual-system.md:113` corrected; Systerna comment in `Work.astro:22` states the current choice; script headers name CI job `check` (#48, #49) |
| CLN-006 | — | fixed | All three check scripts use `readdirSync(dir, { recursive: true })` (#49) |
| CLN-007 | — | fixed | `HomePage.astro` holds the section order; both routes are 6-line wrappers (#48) |
| CLN-008 | — | fixed | One `main` rule in `BaseLayout.astro:130-136`; one `.intro` rule in `Hero.astro:305-309` (#48) |

## Not verified

| Area | Why not verified | Evidence needed | How to get it |
| --- | --- | --- | --- |
| Subfloor browser support against this site's browsers | The project documents no supported-browser list, and Subfloor's support statement at `f691a41` was not read | Both lists side by side | Read Subfloor's README or docs at the revision to be adopted; decide the site's browser support in `docs/SPEC.md` |
| Mobile menu scroll lock on iOS Safari | Needs a real device; outside a source-only cleanup audit | Scrolling the page behind the open menu on an iPhone | Manual check, or include it in the next web quality audit |
| Current desktop header height at every width between 720 and 1440 px | No build or browser run for this audit | Header `getBoundingClientRect().height` across widths | Part of the CLN-010 verification |

## Checks without findings

- **Reachability.** Every component in `src/components/` has a consumer (script over imports and MDX use). Every design token is used outside `tokens.css`, except `--pink-overprint`, which `--shadow-heading` uses inside it. `package.json`, `astro.config.mjs` and `public/` are unchanged since the previous audit, so its dependency and public-file checks still apply.
- **Removed Work intro (#51).** No leftover `intro` key, style or wrapper in `Work.astro` or either dictionary.
- **Family script.** The shiver script keeps its own `IntersectionObserver` and does not use `[data-loop]`; `docs/design/motion.md` records why (a run already under way finishes instead of freezing). Its timer keeps scheduling while off screen, but the work per tick is two class checks, so it is not a finding.
- **Family `AGENTS.md` mono split** (`Family.astro:38,92-97`). It special-cases one file name in the copy; `PrivacyNotice` has its own small markup for links. Two different needs, each in one place; keep it until a second term needs the mono style.
- **New-tab link.** Only the Family site links open a new tab; the pattern exists once and is tested.
- **Comments.** The comments added in #48 to #53 and `bcca710` match the code (Family section, shiver, hero height, `src/assets/family/README.md`). No TODO or FIXME comments.
- **Source tree.** `git status --porcelain` was empty before writing this report and showed only this report afterwards. No build, install or test was run.

## Remediation log

| Finding | Status (fixed in code, mitigated, accepted, deferred) | Change and date | Notes |
| --- | --- | --- | --- |
| CLN-009 | fixed in code | `fix/family-cleanup`, 2026-12-03 | `Family.astro` uses `profiles.github`; `profiles.ts` comment names the Family section. Built `dist/` identical to before; `pnpm verify` and `pnpm test:e2e` (224) pass |
| CLN-011 | fixed in code | `fix/family-cleanup`, 2026-12-03 | Family title is a three-part tuple in both dictionaries, like About; `highlight` key and `split` removed. Built `dist/` identical, including both headings |
| CLN-012 | fixed in code | `fix/family-cleanup`, 2026-12-03 | Yellow card chosen by `tool.slug === 'ai-starter-pack'`. Built `dist/` identical |
| CLN-010 | fixed in code | `fix/hero-header-height`, 2026-12-03 | `--header-height` (96 px) in `tokens.css` is the header's `min-height` from 720 px and is subtracted by the desktop hero. New `landing.spec.ts` test checks header + hero end at the bottom of a 1440 × 900 and 1280 × 720 screen in both languages; it fails with the old 76 px value (920 vs 900). `pnpm verify` and `pnpm test:e2e` (228) pass |
