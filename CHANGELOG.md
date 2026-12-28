# Changelog

## Portfolio V3

- Put engineering work first while keeping the freelance introduction and the arcade experience.
- Featured three projects, added technology filtering, and expanded the evidence and reproduction sections for all nine cases.
- Added archived Lunar Lander comparisons and recorded runs, plus merged contribution links and credential sources.
- Updated typography, keyboard focus, reduced motion, rendering and contrast.
- Added static share metadata, route validation and browser download checks.

## Portfolio V2

## Preserved
- Full GTA Vice City / San Andreas Arcade experience (`#gta-loading-screen`, 11 artwork slides, 6-star wanted meter, cash counter, radio wheel, San Andreas pause menu, printable police dossier, cheat codes `HESOYAM` / `AEZAKMI` / `PROFESSIONALSKIT` / `LEAVEMEALONE`).
- All 9 projects, 9 interactive card mini-demos, and 9 deep-dive `<dialog>` simulations.
- Interactive terminal CLI, resume PDF download, and contact form.

## Added
- `src/data/portfolio-data.js`: Shared data store for projects, case studies, research studies, evidence-based skills, experience, achievements, and engineering notes.
- `src/core/router.js` & `vercel.json`: Clean-URL routing for `/projects/:slug`, `/research`, `/research/:slug`, `/blog`, `/blog/:slug`, and `/arcade`.
- Dedicated Homepage **Research Highlights (`#research`)** and **Technical Writing (`#writing`)** sections.
- Category filter bar (`#project-filters`) and Featured project badges on the top 3 projects.
- Evidence-based skill-to-project mapping (`#pro-evidence-skills`) in Pro Mode.
- Terminal commands: `whoami`, `research`, `experience`, `achievements`, `resume`, `contact`, `github`, `linkedin`, `theme`, `arcade`, `professional`.
- Automated Node.js test suite (`tests/portfolio-v2.test.mjs`) and full documentation suite (`PORTFOLIO_AUDIT.md`, `CONTENT_VERIFICATION.md`, `ARCHITECTURE.md`, `TEST_REPORT.md`, `MAINTENANCE.md`).

## Improved & Fixed
- **Default Entry Point:** New visitors now land directly in Professional Mode (`pro`) without being blocked by the GTA loading screen, with a prominent **Enter GTA Experience** CTA.
- **Opt-In Audio:** Pro Mode generative Web Audio (`proAudioState.enabled`) now defaults to `false` (opt-in).
- **Performance:** Removed unused `three.min.js` (~600 KB) CDN dependency.
- **Accessibility & Privacy:** Added skip-to-content link, `:focus-visible` outlines, `prefers-reduced-motion` support, contact form honeypot, and removed precise residential street address.
- **Content Integrity:** Reconciled conflicting Stock Price Prediction metrics and qualified Gamepad AI experimental benchmark labels (`CONTENT_VERIFICATION.md`).

## Browser-tested follow-up

- Reordered featured work, revised the hero, added combined technology and category filters, mission progress, replayable introduction, optional interface chooser and separate arcade sound control.
- Improved light-theme contrast, header responsiveness, demo labeling, focus isolation, terminal Tab behavior, form feedback, research navigation and article reading tools.
- Deferred arcade artwork, added eleven WebP derivatives and suspended offscreen rose animation. Retained originals and existing public routes.
- Added direct route preview, expanded sitemap, reader metadata and route/asset tests. No database migration or framework change.
