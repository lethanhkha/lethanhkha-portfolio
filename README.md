# Thanh Kha — Portfolio

A bilingual React + TypeScript portfolio for Full-stack Intern / Fresher applications. Dark obsidian surfaces, cyan accents, and a three-layer UI / API / Data sculpture.

## Development

```powershell
npm install
npm run dev
```

```powershell
npm run typecheck
npm run build
npm run preview
```

The production output is `dist/`. No backend, credentials, or external model service is required. Production deployment is documented in [DEPLOYMENT.md](DEPLOYMENT.md).

## Content and behavior

- Edit profile and technologies in `src/data/portfolio.ts`; bilingual project content lives in `src/data/projects.ts`.
- All three projects appear in an infinite 3D arc carousel with spaced, inward-tilted cards. Drag/swipe or arrow keys/buttons rotate it. Clicking a side card centers it; clicking the centered card or overview action opens its native dialog. Closing restores focus and preserves the selected position. Reduced motion updates instantly. Each opens a native modal overview. Oruva is nearing completion; Tideway and Daybreak are in planning.
- Project links use `?project=oruva` (also `tideway`, `daybreak`); Back/Forward and direct links are supported.
- Native anchor navigation and dialogs replace Lenis, GSAP, and Motion. Dialogs contain Tab focus, return focus, lock scrolling, and make the background inert.
- Scroll reveal uses IntersectionObserver: sections and project/skill blocks fade upward once when entering the viewport. Reduced motion shows them immediately; keyboard focus also reveals a block. Blocks are visible by default if the observer cannot initialize.
- Three.js is dynamically imported only at 1024px and above, with a fine pointer, no reduced-motion preference, and no data-saving preference. It renders during assembly or pointer movement, then rests. Hidden tabs and offscreen canvases stop rendering.
- Select UI / API / DATA with the labeled buttons or click a slab in the live sculpture. Picking excludes decorative lines, allows an extra 18 CSS pixels around slab edges, and retains the pressed target while the sculpture moves. The chosen slab lifts and brightens, and bilingual copy explains that part of the stack. Pressing the same button again resets the view. The controls also work on the static mobile/reduced-motion view.
- Current project drawers show brief overviews. Planned features and technologies are labeled accordingly; Tideway and Daybreak have no release links or fabricated screenshots. Oruva retains its existing public preview and source links.
- Detailed case studies and optional interactive workflows can be added when projects are ready: populate `caseStudy`, screenshots, and verified links in the project data, then add the matching workflow in `src/data/projectFlows.ts`.
- The quick picker centers any of the three projects through the shortest route and marks the current selection.
- Clicking a centered project card animates its cover into the native project dialog; closing animates the same cover back to its source. Escape, backdrop click, and the close button share this behavior. The animation cancels cleanly on close, resize, or reduced-motion changes; direct links and text buttons open the regular dialog.
- Mobile/tablet, reduced motion, blocked chunks, and unavailable/lost WebGL use the matching static WebP. A local vector illustration backs up the poster if the image cannot load. No content depends on 3D loading.
- The header sun/moon toggle switches light/dark and remembers the choice. All project cards list their full stack, with planned labels for unfinished apps. A floating Back to top control appears after scrolling.
- English is the initial language; the saved EN/VI choice is retained. Blocked localStorage falls back to in-memory language state.
- Fonts are self-hosted. Canonical URL, Open Graph/Twitter image, robots.txt, and sitemap target `https://portfolio.lethanhkha.id.vn/`.

## Asset provenance

The Oruva screenshot was captured from its public site on December 12, 2026. No sign-in or account creation was used. It shows the public sign-in page and is described accordingly in its alt text. Carousel covers are original project artwork: Oruva uses its real icon from the local client/public/icons directory; Tideway and Daybreak use labeled concept artwork. The Oruva public sign-in screenshot remains available in its detail view. No authenticated dashboard screenshot was available in the local project.

Overviews follow the local projects under `T:/Projects/web/`: Oruva's README, package manifests, and habit/streak implementation; Tideway's and Daybreak's product requirements and architecture documents. Planned capabilities are presented as plans. No private deployment details are included in the portfolio.

The hero sculpture is original procedural Three.js geometry. Its fallback is rendered from that same scene. The share image is generated locally from the fallback and type. No stock portraits, testimonials, performance figures, or CV were invented.

```powershell
npm run assets:projects  # Refresh Oruva's public-site screenshot
npm run assets:poster    # Render the sculpture poster and verify interactions
npm run assets:share     # Regenerate the 1200 × 630 share image
npm run build           # Include regenerated public assets in dist
```

## Browser verification

The scripts use headless Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Set `CHROME_PATH` to use another local Chrome/Chromium executable. No personal browser profile is used.

```powershell
npm run build
npm run test:browser
npm run test:performance
npm run test:interactions
node scripts/test-project-arc.mjs
node scripts/test-project-polish.mjs
```

With `npm run preview` running, `node scripts/test-scroll-reveal.mjs` verifies reveal-on-scroll, one-time playback, keyboard visibility, and reduced-motion behavior on desktop/mobile.

`test:interactions` also expects `npm run preview` to be running (or a `PREVIEW_URL`). It clicks the centers and expanded edges of all three rendered slabs, verifies bilingual project names/statuses, checks overview-only drawers and unavailable demo links, audits responsive accessibility, and checks the Oruva shared preview transition. Artifacts are written to `.cache/interactive-review/`.

`test:browser` serves the build on an ephemeral loopback port, checks EN/VI at 320/390/768/1024/1440px, runs axe WCAG A/AA checks, and exercises dialog focus, Escape, history, direct links, clipboard success/failure, expandable tools, and unavailable storage/3D. Reports and screenshots go to `.cache/review/`.

`test:performance` runs Lighthouse mobile three times against a local gzip-enabled server and writes individual HTML/JSON reports plus the median in `.cache/review/performance.json`. These are lab measurements, not production field data.
