# Maintenance Guide

## 1. Adding a New Project
1. Add the project object (including `caseStudy`) to `PROJECTS` in `src/data/portfolio-data.js`.
2. Add the corresponding `<article class="project-card">` and `<dialog>` in `index.html` with matching `cardId` and `dialogId`.
3. Register any interactive mini-demo in `initProjectCardMiniDemos()` and modal demo in `initDemos()` inside `script.js`, plus its terminal slug in `commands`.
4. Add the new `/projects/<slug>` URL to `sitemap.xml` and update `tests/portfolio-v2.test.mjs`.

## 2. Updating Research Studies & Engineering Notes
- Edit `PORTFOLIO_DATA.research.studies` or `PORTFOLIO_DATA.articles` in `src/data/portfolio-data.js`. Changes automatically propagate to the homepage grids and `/research/:slug` / `/blog/:slug` views.

## 3. Updating Resume & Assets
- Replace `Suryansh_Sharma_Resume.pdf` at the repository root (keep the filename or update `owner.resumeUrl` and `index.html` links).

## 4. Running Tests Locally
```bash
node --test tests/portfolio-v2.test.mjs
```

## Content and behavior

- Verify metrics against logs before changing cards, case studies, research notes, terminal results or dossier rows. Record dataset, split, sample count, uncertainty and source in CONTENT_VERIFICATION.md.
- For a publication, add a study with verified authors, title, date, status, citation, codeUrl and projectSlug. Use a real venue and DOI only after confirmation. Add its route to the sitemap. For an article, include a slug, summary, readingTime, category, relatedProject and sections with heading and body. Optional fields include code, equation, image under /pics/ with alt, and rows with a header row. Use trusted local data only.
- Update experience and achievements in the HTML, corresponding terminal commands and shared data. For new commands use initTerminal and its help output. Never execute user input. For new missions match the cardId and dialogId with native HTML controls. Discovery is automatic. Add Easter eggs to initCheatCodes and check typing inside forms.
- Theme tokens and breakpoints live in style.css. Use new filenames when replacing cached images. Keep vercel.json rewrites, sitemap.xml, metadata and the preview synchronized. Run both test suites before a preview deployment.

## Arcade soundtrack

The six local stereo MP3s under audio/ are original instrumental cues created with Sound. The eight-second intro starts Flash FM under the sting at 25% progress. At 70% the station settles to background volume. Keep the track continuous when dismissing the overlay. The tuning effect plays only when changing stations. Keep the intro timeline in initGTALoadingScreen synchronized with the rendered duration. The four 48-second radio tracks loop through one shared media element. Edit radioStations in script.js and the matching station buttons in index.html together. Only selected audio is loaded. The preview server supports audio/mpeg and byte ranges. Use the browser checks after changing audio assets.
