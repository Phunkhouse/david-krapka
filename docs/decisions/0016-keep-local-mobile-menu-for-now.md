# 0016. Keep the local mobile menu; adopt Subfloor with the next overlay

Date: 2026-12-03  
Status: accepted (David, 3 December 2026)

## Context

The [code cleanup audit of 3 December 2026](../audits/2026-12-03/code-cleanup.md) listed the mobile menu in `src/components/Header.astro` as a candidate for Subfloor's `MobileNav`. Subfloor is David's component kit and one of the toolkits shown in the landing page's Family section. Its consumer rules say a project using it must not hand-roll a phone menu, scroll lock, focus trap or `inert` handling. This site does not use Subfloor today, and it has no other component kit.

The local menu is a panel under the header bar. It has about 50 lines of script (Escape, `inert` on `main` and `footer`, closing from 720 px and on the skip link) and about 140 lines of styles (toggle and panel), including the scroll lock `html.menu-open { overflow: hidden }`. Without JavaScript the menu button is a link to the footer navigation. `tests/e2e/shell.spec.ts` covers opening, closing, focus and the skip link (WEB-002).

Evidence gathered for this record:

- **Subfloor:** `@subfloor/core`, `@subfloor/astro` 0.8.1, published 3 December 2026, repository at `f691a41`. `MobileNav` is a modal `<dialog>` (`placement="top"` drops it from under the header). It opens without JavaScript through Invoker Commands, and its script adds the iOS touch scroll lock, focus return and closing transitions. It supports Safari and iOS 17.4+ and the last two versions of Chromium-based browsers and Firefox. The project has no stated browser support (`docs/SPEC.md`).
- **iOS scroll lock of the current menu:** checked in Safari on the iOS 27 Simulator (iPhone 17) against the built site served by `wrangler dev`. With the menu open, swiping up on the panel and down on the header bar did not move the page behind. Not checked on a physical iPhone or on iOS 17 to 26. `overflow: hidden` on the root element has stopped touch scrolling in Safari since iOS 16, so those versions are expected to behave the same.
- **Adoption cost:** the unlayered `* { margin: 0 }` reset in `src/styles/global.css` must move into a CSS layer named before Subfloor's; `@subfloor/core/base.css` is added on every page; the dialog's parts must be restyled to the print look (ink panel, yellow display links with pink shadows, counters, CTA and language switcher); the kit's script must pass the hash-based Content Security Policy; and the menu tests change from a disclosure to a modal dialog. Before 1.0, any minor Subfloor release may break things.

## Decision

Keep the local mobile menu for now. Adopt Subfloor when the site gets its next overlay or form control (a modal, sheet, popover, menu or form field), or when the mobile menu needs a redesign. At that point, use `MobileNav` for the menu in the same change. Take `SegmentedLinks` (language switcher) and `ButtonLink` (`Button.astro`) at the same time if they fit the design without overrides longer than the local components.

## Alternatives considered

- **Adopt `MobileNav` now.** It would delete the local script and scroll lock and make the site a real user of its own toolkit. But the measured problem it would fix (scroll lock on iOS) does not occur on current Safari, the local menu is tested, and the change would touch the global reset, the CSP and every page's CSS for one component.
- **Adopt Subfloor for the button and language switcher only.** These are links with no behaviour for the kit to add, so the kit would bring its base styles and upgrade terms for no functional gain.

## Consequences

- No new dependency or global CSS change now; the menu keeps its current behaviour and tests.
- The site keeps a hand-rolled phone menu that Subfloor's rules would forbid in a project that uses the kit. When Subfloor is adopted, the menu must move to `MobileNav` in that same change, not later.
- Revisit when any of these happens: a new overlay or form control is planned; the menu is redesigned; a real-device report shows the page scrolling or focus escaping behind the open menu; or Subfloor reaches 1.0.
