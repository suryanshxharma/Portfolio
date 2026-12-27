# Portfolio V2 — System Architecture

## Overview

Portfolio V2 unifies three interconnected experiences inside a zero-framework, static HTML5/CSS3/ES6+ web application deployed on Vercel:

1. **Experience A — Professional Engineering Portfolio (`[data-mode="pro"]`)**: Default entry point for recruiters, engineering leaders, and startup founders. Features the Hero, Featured Projects, Evidence-Based Skills, Experience, Technical Writing, and a live procedural 3D Glyph Rose (`setupGlyphRoseScene`).
2. **Experience B — Academic & Research Portfolio (`/research`, `/research/:slug`, `/projects/:slug`)**: Dedicated shareable case studies and research study pages hydrated from `src/data/portfolio-data.js`.
3. **Experience C — GTA Interactive Arcade Experience (`[data-mode="arcade"]`, `/arcade`)**: Fully preserved retro Vice City / San Andreas experience with loading slides, 6-star wanted meter, cash counter, radio wheel, San Andreas pause menu, cheat codes (`HESOYAM`, `AEZAKMI`, `PROFESSIONALSKIT`, `LEAVEMEALONE`), and printable police dossier.

## Architecture Diagram

```mermaid
flowchart TD
    URL["Browser URL (/ /projects/:slug /research /blog /arcade)"] --> Vercel["vercel.json Clean-URL Rewrites"]
    Vercel --> Index["index.html"]
    Index --> Data["src/data/portfolio-data.js (Shared detail data)"]
    Index --> Router["src/core/router.js (History API + Overlay Views)"]
    Index --> Script["script.js (Mode Switch, Terminal, Demos, 3D Glyph Rose, Audio)"]
    Data --> Router
    Data --> Script
```

## File Responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Semantic landmarks (`#main-content`), skip link, navigation, 9 project cards, 9 interactive `<dialog>` modals, GTA overlays, `#v2-page-view` host, SEO JSON-LD |
| `src/data/portfolio-data.js` | Centralized `window.PORTFOLIO_DATA` store (`projects`, `research`, `skills`, `experience`, `achievements`, `articles`) |
| `src/core/router.js` | History API router handling `/projects/:slug`, `/research`, `/research/:slug`, `/blog`, `/blog/:slug`, `/arcade`, and section scrolling |
| `script.js` | Mode switching (`pro` default / `arcade`), dark-only appearance, terminal CLI (with Tab completion & history), 9 modal/card demos, 3D Glyph Rose canvas, opt-in Web Audio, GTA HUD/cheats |
| `style.css` | Dual-mode CSS tokens, Pro obsidian/emerald/rose theme, Arcade Vice City theme, WCAG focus styles, reduced-motion media query |
| `vercel.json` | Clean-URL rewrites, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), and one-day image caching |
| `tests/portfolio-v2.test.mjs` | Node.js automated verification suite |

## Runtime behavior

The head fixes the color scheme to dark and chooses the stored mode, with a professional default and guarded storage access. Direct content routes open in professional mode. The optional arcade intro owns its timers and removes listeners on dismissal. The rose uses Canvas 2D projection and pauses when offscreen or behind a reader. Audio defaults off for each session. Mission discovery counts distinct opened dialogs per page load.

The router delegates route links, updates history and metadata, makes background content inert while reading, and opens the same native dialogs as the cards. The terminal dispatches only own properties of a fixed command map, escapes echoed text and generates open commands from project slugs. The contact form validates locally and hands off to a mail client. No message is stored or sent by a server.

Shared data drives detailed pages, filters, skills, studies, notes and generated terminal navigation. Legacy cards, experience, dossier, modal copy and some command text remain authored in HTML or script.js. Keep those in sync. Metadata updates require JavaScript. Social crawlers may see the homepage preview.
