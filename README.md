# Suryansh Sharma — Portfolio V2

**Live URL:** `https://suryanshxharma.vercel.app/`
**Role:** AI/ML Engineer | Applied AI Researcher (`@suryanshxharma`)

## Overview

A dual-mode engineering, academic research, and interactive retro-arcade portfolio built with vanilla HTML5, CSS3, and ES6+ JavaScript:

- **Professional Engineering Mode (Default):** Clean obsidian/emerald/crimson UI featuring a live procedural 3D Glyph Rose (`setupGlyphRoseScene`), category-filtered projects, evidence-based skills, and opt-in generative Web Audio.
- **Academic & Research Portfolio (`/research`):** Structured studies covering Hybrid ResNet-50 + ViT XAI, Potential-Based Reward Shaping (LunarLander-v3), and Engine-Telemetry Game QA.
- **Engineering Case Studies (`/projects/:slug`):** Shareable architecture, implementation, evaluation, and reproducibility breakdowns for all 9 projects.
- **Technical Writing (`/blog`):** Reusable engineering notes linked to repository codebases.
- **GTA Interactive Experience (`/arcade`):** Preserved Vice City / San Andreas mode with loading slides, 6-star wanted meter, radio tuner, pause menu, cheat codes, terminal CLI, and printable police dossier.

## Project Structure

```text
portfolio/
├── index.html                    # Main document, 9 project cards/dialogs, GTA overlays, SEO JSON-LD
├── style.css                     # Dual-mode design tokens, Pro/Arcade themes, A11y & reduced-motion
├── script.js                     # Mode switching, terminal CLI, 9 demos, 3D Glyph Rose, Web Audio
├── src/
│   ├── data/portfolio-data.js    # Shared detail data
│   └── core/router.js            # History API client-side router for clean URLs
├── tests/
│   └── portfolio-v2.test.mjs     # Automated Node.js verification suite
├── vercel.json                   # Clean-URL rewrites & security/cache headers
├── sitemap.xml / robots.txt      # SEO metadata
├── Suryansh_Sharma_Resume.pdf    # Resume asset
├── PORTFOLIO_AUDIT.md            # Phase 0 audit & feature inventory
├── CONTENT_VERIFICATION.md       # Metric verification & owner checklist
├── ARCHITECTURE.md               # System architecture & Mermaid diagram
├── TEST_REPORT.md                # Automated test results & known limitations
├── CHANGELOG.md                  # Preserved, added, and fixed items
└── MAINTENANCE.md                # Content & deployment update guide
```

## Local Development & Testing

```bash
# Serve locally
node preview.mjs

# Run automated tests
node --test tests/portfolio-v2.test.mjs
```

## Deployment

Configured for zero-build static deployment on Vercel via `vercel.json`. Per project guidelines, do not deploy to production without explicit owner authorization.

Open http://127.0.0.1:3000 with Node 22+ running the preview. The server applies the same route patterns as Vercel. Direct file opening cannot resolve root-relative paths. There is no compile step or runtime dependency install. Run `node --test` before publishing. Optional browser smoke tests use Chrome and Playwright Core as described in TEST_REPORT.md.

Use MAINTENANCE.md to update content. Keep the source assets alongside their WebP copies. To publish after approval, run `vercel` for a preview in the linked project, check a nested URL and the PDF, then use `vercel --prod` for production. No environment variables or build command are required.
