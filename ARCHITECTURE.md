# Portfolio V3 architecture

## Request lifecycle

1. Vercel runs `node build.mjs`. The build reads the trusted local content scripts with Node's VM, copies public assets and emits a root document, route documents under `dist/pages` and an XML sitemap.
2. Rewrites preserve the public URL. Each HTML head includes a title, description, canonical URL, social preview and JSON-LD. The HTML body is shared. Detail content requires JavaScript.
3. `src/core/router.js` resolves sections, project cases, research studies and blog posts. It updates browser history and metadata during client navigation. `src/data/pages.js` supplies the build and the browser with the same page identities.
4. `index.html` owns the landing sections, individual cards, dialogs and arcade UI. `script.js` binds them using stable IDs. The same cards move into data order, with three initially featured on the professional homepage. The catalogue and arcade expose the full set.

## Content and interaction

- `src/data/portfolio-data.js` holds project narratives, study and article records, profile information and skill references. The HTML and terminal also contain hand-written copy.
- `src/data/evidence.js` associates project slugs with trade-offs, source notes and reproduction steps. Evaluation rows hold mean return, standard deviation and landing count for each condition. The condition switch changes the displayed evidence without starting a model.
- `media/` contains silent recorded episodes, posters and four social previews. `pics/` and `audio/` supply existing arcade assets. Video elements use native controls and defer loading. Browser audio starts through user interaction.
- `style.css` controls dark presentation, mode-specific layout, responsive behavior, reduced motion and focus styles. Canvas work is decorative and separate from the text content.
- The contact form posts JSON to `api/contact.js`. This server-side function validates the fields, rejects honeypot submissions and limits requests per IP per warm instance. The limit is best-effort across multiple instances. Resend receives an HTML template from `lib/contact-email.js` and a plain-text fallback with a fixed recipient and the visitor’s reply address. The template escapes visitor input, preserves line breaks and uses India Standard Time. The function does not persist message bodies. The browser clears an unchanged draft only after provider acceptance.

The static build keeps application infrastructure out of the portfolio runtime. The local preview supports gzip and media byte ranges. Its route matching approximates the Vercel configuration. Test a hosted preview before promoting changes to production.
