GATE: OPEN 48 (rounds used up)

# Portfolio verification — December 12, 2026

## Follow-up: theme, card stacks, and floating top action

- Added a labeled sun/moon toggle in the header, a light palette covering page surfaces, controls, cards and dialogs, and persisted `portfolio-theme` preference. A small initial head script applies the stored choice before rendering; blocked storage preserves a working in-memory toggle. The established dark theme remains the default.
- Every project card now lists all six technologies. Unfinished projects explicitly label these as a planned stack. Card/stage sizing accommodates the extra rows down to 320px.
- Replaced the footer-only top link with a fixed, labeled top button that appears after scrolling. It respects reduced motion and restores keyboard focus to main content.
- Production build/TypeScript passed. `node scripts/test-theme-navigation.mjs` passed at 1440/390/320px in light/dark: persistence on reload, full card stacks without clipping, axe WCAG A/AA checks on page and dialog, floating top action, no horizontal overflow, and blocked localStorage. Screenshots in `.cache/theme-review/` were visually reviewed.

## Follow-up: project ambient lighting

The carousel crossfades between three fixed, decorative light layers when the selected project changes: jade for Oruva, blue for Tideway, and warm gold for Daybreak. Only opacity transitions; there is no continuous animation, new render loop, or gradient repaint on pointer movement. Layers ignore pointer events, and reduced motion switches immediately.

Build/TypeScript passed. Focused Chrome checks verified exclusive active/inactive opacity for all three projects, non-intercepting light layers, reduced motion, mobile overflow, and no browser errors. Desktop/mobile captures in `.cache/light-review/` were visually reviewed. Production deployment and new Lighthouse measurements were not performed.

## Follow-up: covers, quick selection, and return transitions

- All three projects now have coordinated original cover artwork. Oruva uses its authentic local app icon; Tideway/Daybreak retain explicit concept and planning labels. No authenticated Oruva dashboard screenshot exists in the available local assets, so its real public sign-in capture remains in the detail view with that exact label.
- The named quick picker selects the nearest matching slot, shows the current project, wraps on small screens, and uses native keyboard-accessible buttons.
- Opening a project carries its cover into the native dialog. Escape, backdrop, and close-button actions animate the cover back when the source/target are visible. Direct links, reduced motion, or offscreen origins use immediate close. Repeated close actions, resize, motion preference changes, and history cleanup cancel animations and restore source/target visibility.
- Production build/TypeScript passed. `node scripts/test-project-polish.mjs` passed at 1440/390/320px: all picker items, forward/reverse transitions, rapid close, resize during close, reduced motion, focus restoration, no duplicate flight elements, EN/VI axe WCAG A/AA, no horizontal overflow, and no uncaught browser errors. Desktop/mobile screenshots were visually reviewed in `.cache/polish-review/`.
- No runtime dependency or production deployment was added. The performance measurements below remain historical.

## Follow-up: native image drag and pointer tracking

- Project preview images explicitly disable native dragging; the arc also cancels native drag starts and prevents image hit-testing and text selection. This removes the browser's image drag ghost when grabbing Oruva's screenshot.
- Pointer movement is batched into animation frames and tracks the hand directly while dragging. Release easing uses elapsed time instead of a fixed per-frame factor. Re-grabbing an animation begins at the current visible position; smoothed flick velocity expires after a hold, and pointer capture keeps drags working outside the stage.
- Build/TypeScript compilation passed. `node scripts/test-arc-drag.mjs` passed at 1440/390px: starting on the actual image, zero native drag starts or text selection, visible movement while held, no accidental modal, and release outside the stage. These are Chrome functional checks, not measured real-device frame rates.

## December 14 follow-up: spaced infinite project arc

The approved arc replaces the featured/compact project rows. All three projects are peers in a CSS perspective scene, with inward-tilted side cards, visible gaps, soft edge lighting, and a fixed project overview below. Rendering uses the existing React/CSS stack, with no new runtime dependency or second WebGL canvas.

- Drag/swipe supports momentum and seamless wrapping in both directions. Side cards center first; the center card and text action open the existing project dialog. Duplicate visual slots are excluded from keyboard/screen-reader navigation. Arrow buttons and left/right keys offer alternatives to dragging. Rendering stops when settled, reduced motion snaps immediately, and vertical touch scrolling remains native.
- Opening snaps the selected card into place before measuring the shared preview transition. Escape/close restores focus and preserves the carousel selection. Drag release suppresses accidental project opening.
- Production build and TypeScript compilation passed. `node scripts/test-project-arc.mjs` passed EN/VI accessibility and overflow checks at 1440/768/390/320px, plus side/center clicks, details, focus return, infinite wrap, pointer drag, and reduced motion; no uncaught browser errors. Responsive screenshots: `.cache/arc-review/`.
- The existing EN/VI responsive matrix passed at 320/390/768/1024/1440px. Dialog accessibility audits now wait for descendant entrance animations, including shared-preview content, before checking contrast.
- Scroll reveal regression passed at desktop/mobile, including keyboard visibility, one-time playback, reduced motion, and missing observer support.
- Oruva retains its real public screenshot and nearing-completion status. Tideway/Daybreak have conceptual covers, planned scope, and no fabricated release links. No production deployment was performed. Earlier Lighthouse and template gate results below remain historical.

## Latest follow-up: slab picking and project replacement

The portfolio now contains exactly Oruva, Tideway, and Daybreak. The existing layout, native dialogs, shared preview, and reveal-on-scroll behavior are preserved. Earlier sections below describe historical versions and measurements.

- Project summaries follow the local Oruva source/README and the product/architecture documents in `T:/Projects/web/Tideway/docs` and `T:/Projects/web/Daybreak/docs`. Oruva is labeled nearing completion per the user's current status. Tideway and Daybreak are explicitly in planning, without demo/source links, fabricated screenshots, or completed case studies. Their drawers show short overviews and planned scope/technology. The old project entries and their unused public screenshot files were removed.
- Slab picking now intersects solid meshes only, excluding decorative lines that could capture another layer's click. An 18 CSS pixel outline tolerance and cached pointer-down target make selection forgiving while the scene moves. Pointer parallax is reduced and the cursor indicates selectable areas. Labeled keyboard/mobile controls remain available.
- `npm run build` passed, including TypeScript compilation. No runtime dependency was added. The existing optional Three.js chunk size warning remains (approximately 132.1 kB gzip); it is loaded lazily on eligible desktops.
- `npm run test:interactions`: 17 scenario groups passed, including actual clicks at the center and 10 pixels beyond the front rim of each UI/API/DATA slab with a held pointer. EN/VI project names, truthful status labels, overview drawers, lack of planned release links, axe WCAG A/AA checks, and overflow checks passed at 1440/390/320px. Oruva's image transition, cleanup, and focus return passed; no uncaught browser errors.
- `npm run test:browser`: all 23 responsive, accessibility, dialog/history, clipboard, menu, and fallback scenario groups passed. EN/VI passed at 320/390/768/1024/1440px, with no axe WCAG 2/2.1 A/AA violations, broken images, horizontal overflow, or uncaught browser errors.
- `node scripts/test-scroll-reveal.mjs` passed at 1440/390px, including reveal-on-scroll, one-time playback, keyboard visibility, live/initial reduced motion, and missing observer support. Desktop and mobile project screenshots were visually reviewed.
- Current results: `.cache/interactive-review/results.json` and `.cache/review/results.json`. Current responsive screenshots: `.cache/review/`. Lighthouse and the exhausted template gate were not rerun for this focused content/picking change; their results below are historical. Production deployment was not performed.

## Follow-up: interactive architecture and case studies

The approved additions are implemented: selectable UI/API/DATA slabs with bilingual explanations, a project-specific three-step workflow in all four case studies, and a shared preview animation when opening a featured project image. Scroll reveal is retained.

- Production build and TypeScript checks passed. No runtime dependency was added.
- `npm run test:interactions`: 17 scenario groups passed at 1440/390/320px, including actual 3D pixel changes, EN/VI, keyboard tab navigation, axe WCAG 2/2.1 A/AA, direct links, Escape/focus return, rapid close, resize during animation, and reduced-motion changes. No uncaught browser errors.
- The existing responsive/axe matrix passed all 10 EN/VI combinations at 320/390/768/1024/1440px. The remaining 13 interaction/fallback scenarios passed in a separate regression run.
- Scroll reveal checks passed at 1440/390px, reduced motion, and missing observer support. A pointer-focus race discovered during regression was fixed: only keyboard-visible focus immediately cancels the reveal transform, so a pointer click no longer shifts its target between press and release.
- Latest Lighthouse mobile median over three runs: **Performance 99, Accessibility 100, Best practices 100, SEO 100; LCP 1.82s; CLS 0.** The prior 100-point performance table below is historical.
- Initial application JavaScript is approximately 89.5 kB gzip; the optional Three.js chunk is approximately 132.1 kB gzip. Mobile/reduced-motion selection works without downloading Three.js.
- Latest interaction screenshots/results: `.cache/interactive-review/`. Latest Lighthouse reports: `.cache/review/lighthouse-*.html` and `performance.json`.
- The template gate status at the top is the historical upgrade audit. Its existing template-rule findings are not represented as newly passed; no new gate round was run for these expressly approved interactions. Production deployment was not performed.

## Follow-up: scroll reveal restored at the user's request

The user explicitly requested the original reveal-on-scroll behavior after reviewing the upgrade. Project blocks, section headings, skills, and contact content now fade upward once as they enter the viewport. This intentionally overrides the template gate's prohibition on scroll reveals.

The updated build passes TypeScript and production build checks. `node scripts/test-scroll-reveal.mjs` passed at 1440px and 390px, including reveal timing, one-time playback, keyboard focus visibility, runtime reduced-motion changes, initial reduced motion, and missing observer support. The Lighthouse and full-site gate results below describe the earlier upgrade baseline and were not rerun for this focused animation change.

## Build and browser checks

- `npm run typecheck`: passed.
- `npm run build`: passed.
- `npm run test:browser`: 23 scenarios passed; 0 uncaught browser errors.
- EN/VI checked at 320, 390, 768, 1024, and 1440px with axe WCAG 2 / 2.1 A and AA checks; no violations or horizontal overflow found.
- Verified native menu and project dialog focus containment/return, Escape, Back/Forward, direct project links, clipboard success/failure, and expandable tool lists.
- Verified mobile/reduced-motion do not download Three.js; blocked storage, blocked scene chunks, blocked WebGL, runtime context loss, and live motion preference changes preserve content.
- Confirmed the 3D render loop stops while idle.

## Lighthouse mobile

Three local, cold-load mobile lab runs. These are not production field measurements.

| Run | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 100 | 100 | 100 | 100 | 1.80s | 0 |
| 2 | 99 | 100 | 100 | 100 | 1.80s | 0 |
| 3 | 100 | 100 | 100 | 100 | 1.59s | 0 |

**Median: 100 / 100 / 100 / 100. LCP 1.80s, CLS 0.**

## Performance budget

- Taste performance script: **0 FAIL, 1 WARN** across 1440px and 390px.
- Desktop: 320.7 KiB total transfer, one WebGL context; mobile: 189.8 KiB, zero WebGL contexts.
- No broken requests, oversized images, missing image dimensions, or eagerly loaded below-fold images.
- Initial application JavaScript: approximately 85 kB gzip, down from approximately 187 kB. The optional Three.js chunk is approximately 132 kB gzip.
- Remaining budget warning: desktop parses 786.7 KiB of JavaScript including Three.js. Vite also warns that the optional Three.js chunk exceeds 500 kB before gzip. It remains dynamically imported and excluded from mobile/reduced-motion loads.

## Design gate interpretation

The gate remains OPEN, with 48 findings and 19 warnings. This is not reported as a gate pass. No checker files were modified and no findings were hidden.

The approved portfolio uses compact, content-driven sections, a custom procedural 3D hero, two featured projects plus smaller supporting projects, and native disclosures. The remaining gate rules mostly require the skill’s own page scaffolding, named motion hooks, exactly one or two viewport heights per section, a fixed 12-column split, identical sizes for every h3, and sales-page CTAs. Those template rules were not imposed over the approved portfolio layout.

Some additional reports are heuristic mismatches: hover color transitions are classified as scroll reveals, SVG category icons are not recognized as visuals, project names are flagged as non-noun headings, and the scrollbar gutter is included in margin calculations. The independent browser checks and reviewed screenshots are recorded separately above; these gate findings remain visible below.

### Explicit waivers

| Check | Target | Reason |
| --- | --- | --- |
| shader-lint | assets/three-CXfjvu0m.js "sampler3D" | This is an upstream Three.js GLSL sampler type, not a variable named sampler3D. The scanner misparses the declaration. The scene compiles and renders in browser tests. |
| shader-lint | assets/three-CXfjvu0m.js "sampler2DShadow" | This is a valid upstream Three.js GLSL sampler type, not an identifier collision. Renaming the type would break the library. Browser rendering is verified. |
| shader-lint | assets/three-CXfjvu0m.js "common" | This is a Three.js shader chunk include expanded by the library preprocessor, not a GLSL variable declaration. Browser compilation and rendering pass. |
| spill | div.hero-main > div.architecture > div.architecture-canvas > canvas | The scanner treats the inset decorative sibling architecture-grid as a containing panel. The canvas is correctly contained by the full architecture parent; the grid does not contain it. |
| spill | div.wrap.hero-inner > div.hero-main > div.architecture > img.architecture-poster | The poster fills its architecture parent. The smaller architecture-grid is a decorative sibling, not the poster container. Mobile overflow checks pass at 320 and 390 pixels. |

### Open gate findings

| Check | Target | Finding |
| --- | --- | --- |
| scroll-reveal | section#projects "01 / SELECTED WORK Selected projects. Fo" | starts "color" (0.2 s) the moment it is scrolled into view (an IntersectionObserver) on button.text-link |
| scroll-reveal | footer#contact "03 / LET’S TALK Let’s build what’s next." | starts "color" (0.2 s) the moment it is scrolled into view (an IntersectionObserver) on a.button.button-primary |
| text-only | section#stack "The person behind the projects." | the closing section is only text: no picture, icon, mock or effect in it |
| cta | section#stack "The person behind the projects." | the last section before the footer ends with no button |
| copy-headline | div.wrap.hero-inner > div.hero-main > div.hero-text > h1.hero-enter "From interface to infrastructure." | "From interface to infrastructure." does not name what is sold (full stack developer portfolio, full, stack, developer, from flags) |
| copy-headings | div.wrap > div.section-heading > div > h2 "Selected projects." | "Selected projects." names no product, part, place or section (10 headings like it; at most one brand line per page) (and 9 more like it: "Flux", "Vendora", "Oruva", "Understory", ...) |
| heading-scale | div.featured-projects > article.featured-project:nth-of-type(1) > div.project-copy > h3 "Flux" | h3 headings in 4 sizes, 15px ("Frontend & Motion") to 35px (x2.33) |
| off-grid | div.featured-projects > article.featured-project:nth-of-type(1) > button.preview-button > div.project-preview.screenshot-preview "● ● ● flux.lethanhkha.id.vn" | left edge at 731px, 7px off a common edge of its section at 738px (3 elements); 1 more in this section off the grid too (div.project-preview.screenshot-preview at 731px) |
| off-grid | div.skill-grid > article.skill-group:nth-of-type(1) > ul.tags > li:nth-of-type(2) "React 19" | left edge at 220px, 12px off a common edge of its section at 232px (3 elements, like p:nth-of-type(2)); 1 more in this section off the grid too (li:nth-of-type(2) at 220px) |
| hero-enter | section#hero | the hero does not enter on load: no data-enter on the hero and no head line setting html.m-enter (motion.md, The hero's entrance) |
| moment-none | (the page) | a software page (--type) deals no moment: every kind carries one, two on a long page (moments.md) |
| section-height | footer#contact "03 / LET’S TALKLet’s buildwhat’s next.I’" | the section is 582px tall (0.6 screens), 318px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2) |
| section-height | section#projects "01 / SELECTED WORKSelected projects.Four" | the section is 1611px tall (1.8 screens), 189px short of two screens (1800px): every section after the hero is one screen or two, 2px either way (SR-2) |
| section-height | section#stack "02 / ABOUT & CAPABILITIESThe person behi" | the section is 946px tall (1.1 screens), 46px over one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2) |
| section-air | section#projects > div.wrap > div.featured-projects "/01LIVE · IN DEVELOPMENTFluxProductivity" | a top border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3) |
| section-air | section#projects > div.wrap > p.up-next "ON THE DRAWING BOARDElixir — A multi-rol" | a top border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3) |
| section-air | section#stack > div.wrap > div.about-row "TK.Thanh KhaSoftware Engineering · IUHHo" | a bottom border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (and 1 more like it: "GitHub (new tab)LinkedIn") (SR-3) |
| one-section | section#stack "02 / ABOUT & CAPABILITIESThe person behi" | the screen at scroll 3139px (the top of section 4) shows 237px of section 3 beside section 4: a screen shows one section (another may peek 8px, 24px WARN) (SR-4) |
| one-section | footer#contact "03 / LET’S TALKLet’s buildwhat’s next.I’" | the screen at scroll 2700px (stride 3) shows 143px of section 4 beside section 3: a screen shows one section (another may peek 8px, 24px WARN) (SR-4) |
| container-edges | div#root > header.site-header "TK.Thanh KhaProjectsAbout & skillsContac" | the nav's content runs 137px from the left and 152px from the right: 137 and 152px are not one margin; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6) |
| container-edges | section#hero "OPEN TO INTERN / FRESHERThanh Kha / Full" | the content of section 1 runs 137px from the left and 152px from the right: 137 and 152px are not one margin; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6) |
| container-edges | section#projects "01 / SELECTED WORKSelected projects.Four" | the content of section 2 runs 137px from the left and 152px from the right: 137 and 152px are not one margin; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (and 3 more like it: "02 / ABOUT & CAPABILITIE", "03 / LET’S TALKLet’s bui", "TK.Thanh KhaProjectsAbou") (SR-6) |
| container-edges | div#root "Skip to main contentTK.Thanh KhaProjects" | a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6) |
| container-edges | section#hero > div.wrap.hero-inner "OPEN TO INTERN / FRESHERThanh Kha / Full" | the hero's .wrap holds 2 children, 0 of them .hero-text: one .hero-text and at most one strip (SR-6) |
| container-edges | div.hero-main > div.architecture > div.architecture-topline.mono > span:nth-of-type(1) "TK / SYSTEM ARCHITECTURE" | 1 text block starts on a left line at x 773, 636px from the container's left: text starts on the container's left, or on one split line (x 627, 725, 823) (SR-6) |
| container-edges | div.wrap > div.contact-main > div.contact-copy > p:nth-of-type(1) "I’m looking for Full-stack Intern / Fres" | 1 text block starts on a left line at x 755, 619px from the container's left: text starts on the container's left, or on one split line (x 627, 725, 823) (SR-6) |
| container-edges | div.wrap > div.about-row > div.about-copy > p "I like owning the whole process, from th" | 1 text block starts on a left line at x 672, 536px from the container's left: text starts on the container's left, or on one split line (x 627, 725, 823) (and 3 more like it: x 232, x 178, x 146) (SR-6) |
| split-pair | section#hero > div.wrap.hero-inner > div.hero-main "OPEN TO INTERN / FRESHERThanh Kha / Full" | the two columns of the split start 62px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8) |
| split-pair | section#stack > div.wrap > div.about-row "TK.Thanh KhaSoftware Engineering · IUHHo" | the two columns of the split start 8px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8) |
| split-pair | footer#contact > div.wrap > div.contact-main "Let’s buildwhat’s next.I’m looking for F" | the split's columns are off the page's one pair of lines: its right column starts at x 755, the first split's at 749; its right column starts at x 755, on none of the split lines 627 (k=5), 725 (k=6), 823 (k=7) (SR-8) |
| off-grid | article.featured-project:nth-of-type(1) > div.project-copy > ul.tags > li:nth-of-type(3) "Node.js" | left edge at 163px, 9px off a common edge of its section at 154px (3 elements, like a.text-link:nth-of-type(1)); 2 more in this section off the grid too (li:nth-of-type(3) at 163px, li:nth-of-type(4) at 239.5px) |
| off-grid | div.skill-grid > article.skill-group:nth-of-type(2) > ul.tags > li:nth-of-type(2) "Express.js" | left edge at 81px, 19px off a common edge of its section at 100px (3 elements) |
| edge-left | #projects p "Four personal projects, from fin" | starts at x 948.5; the lines are 136.5 and the column starts |
| edge-left | #projects h3 "Understory" | starts at x 737.5; the lines are 136.5 and the column starts |
| edge-left | #projects p "A Vietnamese habit journal that " | starts at x 737.5; the lines are 136.5 and the column starts |
| edge-left | #stack h3 "Thanh Kha" | starts at x 231.7; the lines are 136.5 and the column starts |
| edge-left | #stack p "Software Engineering · IUH" | starts at x 231.7; the lines are 136.5 and the column starts |
| edge-left | #stack p "Ho Chi Minh City, Vietnam" | starts at x 231.7; the lines are 136.5 and the column starts |
| edge-left | #stack p "I like owning the whole process," | starts at x 672.1; the lines are 136.5 and the column starts |
| edge-left | #stack h3 "Frontend & Motion" | starts at x 169.5; the lines are 136.5 and the column starts |
| edge-left | #stack h3 "Backend & Architecture" | starts at x 773.5; the lines are 136.5 and the column starts |
| edge-left | #stack p "Clean modular APIs, strict valid" | starts at x 740.5; the lines are 136.5 and the column starts |
| edge-left | #stack ul.tags "Node.jsExpress.jsHonoJava Spring" | starts at x 740.5; the lines are 136.5 and the column starts |
| edge-left | #stack h3 "Databases & Testing" | starts at x 169.5; the lines are 136.5 and the column starts |
| edge-left | #stack h3 "DevOps & Infrastructure" | starts at x 773.5; the lines are 136.5 and the column starts |
| edge-left | #stack p "Containerized deployments, rever" | starts at x 740.5; the lines are 136.5 and the column starts |
| edge-left | #stack ul.tags "Docker & ComposeLinux VPS (Ubunt" | starts at x 740.5; the lines are 136.5 and the column starts |
| neighbour | #projects section.projects.section "01 / SELECTED WORKSelected proje" | framed, 43px of #stack section.capabilities.section "02 / ABOUT & CAPABILITIESThe per" shows |

### Gate warnings

| Check | Target | Finding |
| --- | --- | --- |
| no-visual | section#projects "Selected projects." | pictures, effects and mocks cover 22% of this section; a feature section needs a visual (about 25% or more) |
| copy-actions | (the page) | the main action "Explore projects" does not read word for word the same in the closing section |
| col-edge | section#stack > div.wrap > div.about-row > div.about-copy "I like owning the whole process, from th" | the second column starts at 3 places: 672px (section#stack), 731px (section#projects), 749px (section#hero) |
| section-gaps | section#hero / section#projects | uneven space at the edge of a band: 113px outside its edge, 33px inside it (the space on either side of a change of ground reads as one gap only when the two match) |
| links | header.site-header > div.wrap.header-inner > nav.desktop-nav > a:nth-of-type(3) "Contact" | "Contact" goes to #contact, in the footer |
| links | dialog#mobile-navigation > nav > a:nth-of-type(3) "03Contact" | "03Contact" goes to #contact, in the footer |
| links | div.hero-main > div.hero-text > div.actions.hero-enter > a.button.button-secondary "Get in touch" | "Get in touch" goes to #contact, in the footer |
| links | div.wrap > div.about-row > div.about-copy > a.text-link "Looking for Full-stack Intern / Fresher " | "Looking for Full-stack Intern / Fresher " goes to #contact, in the footer |
| nav-family | div#root > header.site-header | the nav's links and actions use 2 type families (Be Vietnam Pro, Cascadia Code) |
| nav-labels | header.site-header > div.wrap.header-inner > nav.desktop-nav > a:nth-of-type(2) "About & skills" | "About & skills" opens a section headed "The person behind the projects." |
| nav-labels | header.site-header > div.wrap.header-inner > nav.desktop-nav > a:nth-of-type(3) "Contact" | "Contact" opens a section headed "Let’s build what’s next." |
| copy-length | section#stack "The person behind the projects." | 2 sections over 90 words a screen outside the UI mocks ("The person behind the pr" 158, "Selected projects." 91); 99 words a screen across the page (386 words in 3.9 screens): a tech page says it in about 80 or fewer |
| visual-caption | div.wrap.hero-inner > div.hero-main > div.architecture > div.architecture-baseline.mono "INTERFACE → INFRASTRUCTURE" | a small 9px line is laid over the lower half of the picture architecture-poster.webp: "INTERFACE → INFRASTRUCTURE"; no caption or description under any image, render or visual (house rule) |
| nav | div#root > header.site-header > div.wrap.header-inner > a.brand "TK ." | the nav is lopsided: its first item starts 7px inside the content's edge (20px), while its last ends on the other edge |
| off-grid | div.skill-grid > article.skill-group:nth-of-type(1) > ul.tags > li:nth-of-type(2) "React 19" | left edge at 96.5px, 3.5px off a common edge of its section at 100px (3 elements, like p:nth-of-type(2)); 1 more in this section off the grid too (li:nth-of-type(2) at 96.5px) |
| photo-set | article.featured-project:nth-of-type(2) > button.preview-button > div.project-preview.screenshot-preview > img "vendora-640.webp" | 2 photographs in more than one look: lightness from 0.06 to 0.87; the odd one out is vendora-640.webp |
| copy-em-dash | (the copy) | 11 em dashes in the body (budget 2) |
| copy-numbered | (the copy) | 9 step numbers |
| copy-footer-signoff | copy x1: "Designed & built by T..." | a sign-off line in the footer |

## Artifacts and limits

- Public project captures: Flux and Vendora landing/storefront pages; Oruva public sign-in page. Understory is a labeled architecture illustration, not a fabricated screenshot.
- Hero fallback is rendered from the same Three.js scene; a vector illustration is a secondary image-load fallback.
- Open Graph image: `public/og-image.png`, 1200×630, visually inspected.
- Browser screenshots, raw results, and Lighthouse HTML/JSON reports: `.cache/review/`.
- Preview is served at http://127.0.0.1:4173/. Production deployment was not performed.
- Verified in headless Chrome, including software WebGL. Safari, physical mobile devices, and real-GPU frame rates were not measured.
- No CV, invented customer proof, or unverified performance statistics were added to the page.
