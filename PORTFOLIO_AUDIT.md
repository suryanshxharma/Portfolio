# Portfolio V2 — Phase 0 Repository Audit

**Repository:** `https://github.com/suryanshxharma/portfolio` (`https://suryanshxharma.vercel.app/`)
**Owner:** Suryansh Sharma (`@suryanshxharma`)
**Audit Date:** 2026-12-27

---

## 1. Current Architecture

- **Stack:** Vanilla HTML5 (`index.html`, 2,577 lines, 145 KB), CSS3 (`style.css`, 5,262 lines, 121 KB), and ES6+ JavaScript (`script.js`, ~3,000 lines, 109 KB), deployed as a static site on Vercel.
- **Fonts:** Google Fonts (`Inter`, `Outfit`, `Permanent Marker`, `Fira Code`, `UnifrakturMaguntia`, `Rajdhani`) plus monospace references to `JetBrains Mono`.
- **3D / Graphics:** Procedural 2D Canvas 3D Glyph Rose (`setupGlyphRoseScene` in `script.js`); `three.min.js` r128 is still loaded in `<head>` via CDN despite no longer being used by `initPro3DWebGL()`.
- **Assets:** `Suryansh_Sharma_Resume.pdf` (128 KB), `pics/` (11 GTA artwork slides totaling ~93 MB, with `gta_slide_8.png`–`12.png` at 7–9 MB each), `robots.txt`, `sitemap.xml`, `google7f7feeef86e51378.html`.
- **Routing:** Single-page anchor navigation (`#hero`, `#about`, `#experience`, `#terminal`, `#projects`, `#services`, `#skills`, `#leadership`, `#contact`). No path-based routing (`/projects/:slug`, `/research`, `/blog`, `/arcade`) or `vercel.json` SPA rewrites yet.
- **State:** `localStorage` keys `theme` (`dark`/`light`) and `portfolio-mode` (`arcade`/`pro`, currently defaulting to `arcade` for first-time visitors).

---

## 2. Feature Inventory (Baseline)

| Feature | Existing Implementation | Dependencies | Current Behavior | Proposed Improvement | Regression Test |
|---|---|---|---|---|---|
| Dual-Mode Switcher | `initHybridModeSwitch()`, `setPortfolioMode()` | `localStorage`, `[data-mode]` | Defaults to `arcade`; `Shift+P` or button toggles `arcade`/`pro` | Default to `pro` for new visitors; add `/arcade` & prominent "Enter GTA Experience" CTA; preserve `localStorage` | Toggle Pro ↔ Arcade; verify reload persistence & `Shift+P` |
| Theme Switcher | `initTheme()`, `#theme-toggle` | `localStorage`, `[data-theme]` | Switches `dark`/`light` | Keep intact across all routes & Pro/Arcade modes | Toggle dark/light; verify contrast & persistence |
| GTA Loading Screen | `#gta-loading-screen`, `initGTALoadingScreen()` | `pics/gta_slide_*`, CSS transitions | Blocks initial view in `arcade`; 11 rotating slides + skip button | Never block `pro` default entry; keep skip button & `prefers-reduced-motion` support | Enter Arcade mode; verify slide rotation & Skip Intro button |
| GTA HUD & Wanted Stars | `#gta-hud-bar`, `#gta-wanted-hud`, `addReputationStar()`, `addCash()` | `script.js` DOM + audio | Awards stars & `$100,000` on interactions | Preserve & add mission discovery progress | Open project dialogs; verify wanted stars & cash increment |
| GTA Audio & Radio | `initGTARadioStation()`, `initRadioWheelModal()`, Web Audio synths | Web Audio API | Synthesizes Vice City chimes, gunfire, menu clicks, radio | Ensure opt-in audio (`proAudioState.enabled = false` initially); preserve all Arcade SFX | Toggle Arcade radio wheel & Pro sound toggle |
| San Andreas Pause Menu | `initSanAndreasPauseMenu()`, `ESC` key | `#sa-pause-modal`, `pics/` | Opens San Andreas pause menu with rotating gallery & map/stats | Preserve `ESC` & button trigger without interfering with `<dialog>`/`ESC` | Press `ESC` in Arcade mode; navigate menu items |
| Cheat Codes & Easter Eggs | `initCheatCodes()` (`HESOYAM`, `AEZAKMI`, `PROFESSIONALSKIT`, `LEAVEMEALONE`) | Keyboard listener | Triggers cash, maximum stars, arsenal toast, star reset | Preserve all 4 cheat codes | Type `HESOYAM` outside inputs; verify cash & toast |
| Police Dossier / Rap Sheet | `initRapSheetModal()`, `#gta-rapsheet-modal` | Print CSS | Opens printable rap sheet modal | Preserve modal, print layout, and `ESC` close | Open dossier via button/terminal `dossier`; test close |
| Interactive Terminal | `initTerminal()`, `#terminal-input` | `commands` map in `script.js` | Supports `help`, `about`, `projects`, `skills`, `football`, `esports`, `git log`, `cat resume`, `dossier`, `sudo hire`, `wanted`, `clear`, + 9 project slugs | Add `whoami`, `research`, `experience`, `achievements`, `resume`, `contact`, `github`, `linkedin`, `theme`, `arcade`, `professional`; add history (↑/↓) & Tab completion; ensure XSS-safe rendering | Run all existing + new commands; test ↑/↓ & Tab |
| 9 Project Cards + Mini-Demos | `#projects` grid (`proj-card-crop` .. `proj-card-gamepad`) | `initProjectCardMiniDemos()` | Equal-weight 9-card grid with inline interactive previews | Feature top 3 (`Crop Disease`, `Lunar Lander RL`, `GameQA AI`), add category/tech filters, add status & execution-type badges, link to case studies | Filter by category/tech; test all 9 mini-demos |
| 9 Project Dialogs + Sims | `<dialog id="dialog-*">`, `initDemos()` | HTML `<dialog>`, Canvas, Web Audio | Crop MC-Dropout slider, Stock table/chart, Agent console, BillFlow receipt+chime, Zen timer+audio, ExamBro quiz, Lunar 50Hz Canvas sim, GameQA console, Gamepad operator lab | Preserve all 9 dialogs & interactive sims; label execution type (`Client-side simulation`, `Recorded benchmark`, etc.); add Case Study links | Open every dialog; run each simulation & close |
| Pro 3D Glyph Rose | `setupGlyphRoseScene()`, `animatePro3D()` | `#pro-3d-canvas`, Web Audio | Renders 48-petal cupped 3D glyph rose + scroll drift + `#pro-glyph-hud` | Preserve & respect `prefers-reduced-motion`; keep sound opt-in | Switch to Pro mode; verify canvas bloom & `↻ Bloom` |
| Pro 3D Card Tilt | `initPro3DCardTilt()` | CSS `--mouse-x/y` | Tilts cards on mousemove in Pro mode | Preserve with reduced-motion guard | Hover cards in Pro mode |
| Contact Form & Copy Email | `initContactForm()`, `initCopyEmailButton()` | DOM + Clipboard API | Validates form, shows status, copies `suryanshxharma@gmail.com` | Add honeypot spam guard, accessible error/success `aria-live` feedback | Submit empty/valid form; click Copy Email |
| Resume Download | `Suryansh_Sharma_Resume.pdf` links | Static PDF | Download links in Hero & Terminal | Add links in Nav, About, Contact, Arcade, and terminal `resume` | Click download links; verify PDF exists |

---

## 3. Technical Debt & Identified Issues

1. **Monolithic Files & Tightly Coupled Content:** All project data, research context, experience, and skills are hardcoded directly in `index.html` and duplicated in `script.js` (e.g., terminal `projects` list, `commands` descriptions, dossier table).
2. **Default Entry Point:** `portfolio-mode` defaults to `'arcade'`, which displays the fullscreen `#gta-loading-screen` on first load, delaying access to resume, projects, and research for recruiters/admissions committees.
3. **Dead Third-Party Dependency:** `three.min.js` (~600 KB) is loaded in `<head>` even though `initPro3DWebGL` now uses a pure 2D Canvas 3D projection (`setupGlyphRoseScene`).
4. **Heavy Unoptimized Images:** `pics/gta_slide_8.png`–`12.png` are 7.3–9.0 MB each (totaling ~40 MB just for 5 slides), hurting LCP/bandwidth when loaded upfront.
5. **Opt-in Audio:** `proAudioState.enabled` was `true` by default, attempting to start an ambient oscillator on mode switch without explicit audio opt-in.
6. **No Client-Side Routing or Dedicated Case Studies / Research / Writing Views:** Visitors cannot share direct URLs like `/projects/crop-disease-detection`, `/research`, `/blog`, or `/arcade` on Vercel.
7. **Content Metric Inconsistencies:** Stock Price Prediction displays three conflicting numbers (`89.4%` in dossier/SVG, `98.2%` / `97.8%` on card buttons, and `56.4%` directional accuracy in the modal table). Gamepad AI uses `"WR"` (World Record) on a card button without clarifying it is a personal experimental benchmark.
8. **Accessibility Gaps:** Missing skip-to-content link; some interactive widgets lack clear `aria-live` announcements or keyboard focus styling; `prefers-reduced-motion` is not respected by `animatePro3D` or `initGTALoadingScreen`.
9. **No Automated Tests:** Zero unit/regression tests exist in the repository.

---

## 4. Proposed Implementation Strategy (Phases 1–8)

1. **Phase 1 (Architecture & Stability):** Extract centralized, verified data into `src/data/portfolio-data.js` (`projects`, `research`, `experience`, `skills`, `achievements`, `articles`), remove dead `three.min.js`, add `vercel.json` clean-URL rewrites, and implement lightweight client-side History/Hash routing (`/` , `/about`, `/projects`, `/projects/:slug`, `/research`, `/research/:slug`, `/experience`, `/blog`, `/blog/:slug`, `/contact`, `/arcade`).
2. **Phase 2 (Professional Entry & Homepage):** Default new visitors to `pro` mode; add prominent `"Enter GTA Experience"` CTA; add category/tech filtering on Projects; feature top 3 projects; replace arbitrary percentage skill bars in Pro mode with evidence-based skill-to-project mappings while keeping gamified stats in Arcade mode.
3. **Phase 3 (Engineering Case Studies):** Build interactive, shareable case study views (`/projects/:slug`) for all 9 projects with Overview, Architecture, Implementation, Evaluation, Limitations, and Reproducibility—strictly grounded in verified repository code/READMEs.
4. **Phase 4 (Research Portfolio):** Build dedicated `/research` view & section with verified research interests, Crop Disease Hybrid ViT+ResNet-50 & Lunar Lander Reward Shaping studies, explicit publication status (`Research in Progress` / `Unpublished Manuscript` — never fabricated peer-reviewed claims).
5. **Phase 5 & 6 (Arcade, Terminal & Technical Writing):** Preserve 100% of GTA mode, add mission discovery tracker, upgrade terminal with new commands + ↑/↓ history + Tab completion, and build `/blog` reusable Markdown/equation/code article viewer with verified draft templates.
6. **Phase 7 & 8 (SEO, A11y, Performance, Tests & Docs):** Add skip-to-content link, `prefers-reduced-motion`, WCAG 2.2 AA landmarks/focus styles, JSON-LD (`Person`, `WebSite`, `SoftwareSourceCode`, `TechArticle`), updated `sitemap.xml`, Node.js automated test suite (`tests/`), and complete documentation (`ARCHITECTURE.md`, `TEST_REPORT.md`, `CHANGELOG.md`, `MAINTENANCE.md`, `README.md`).

## Working tree baseline and corrections

The original inventory above predates this pass. The working tree already contained uncommitted V2 data, routing, tests, pro default and research views. Its four source tests passed. Chrome exposed eager artwork loading, an oversized header, intro timers running in professional mode, poor light-theme contrast and conflicting metrics. The actual pause menu is #sa-pause-menu. The source images total about 45 MiB. The existing GitHub snake workflow, verification file, original assets, static menu demo, PDF and deployment link are retained.

| Feature | Existing implementation | Dependencies | Current behavior | Improvement | Regression test |
|---|---|---|---|---|---|
| Accent controls and theme | Header swatches and theme switch | Local storage | Four accents and two themes | Compact header | Resize to 320px and change accent |
| Career, education and leadership | About, experience and leadership sections | Static HTML | JUIT, AWS, creator, sports, NCC and esports details | Direct navigation | Follow section links |
| Services and social links | Service cards, contact, hero and footer | External profiles and mail app | Direct contact and networking | Keep drafts and label handoff | Validate form and inspect links |
| Academic studies and notes | V2 overlay router | Shared JS objects | Three studies and four short notes | Metadata, contents, cross-links and keyboard exit | Load every nested route |
| SEO and deployment | Sitemap, robots, JSON-LD, rewrites | Vercel static host | Single document | Expanded sitemap and local route preview | Check response codes and source tests |
