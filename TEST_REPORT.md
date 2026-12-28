# Local verification report

## Lighthouse mobile

Single local Chrome runs with simulated mobile throttling and GPU disabled. The first two rows use uncompressed previews. The third uses the generated V3 site with gzip enabled in the local server. Compression accounts for part of the improvement. These are lab observations and do not measure deployed Vercel performance.

| Preview | Performance | Accessibility | Best practices | SEO | FCP | LCP | Blocking time | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| V2 | 73 | 96 | 100 | 100 | 3.5 s | 5.1 s | 80 ms | 0 |
| V3 | 83 | 100 | 100 | 100 | 3.5 s | 3.5 s | 20 ms | 0.027 |
| V3 with gzip | 99 | 100 | 100 | 100 | 1.7 s | 1.7 s | 0 ms | 0.027 |

## Checks completed

- Eight Node tests passed, including syntax, content relationships, routes, demo targets, local artwork and share images.
- Chrome opened every case, study and note. All nine dialogs opened and responded to the tested interactions. Filters, mobile navigation, history, terminal completion, keyboard skip link, Escape, form validation and dark-mode persistence passed. No uncaught page errors were observed.
- Both arcade launchers, intro audio, Flash FM handoff, tuning controls, mute and return to professional mode passed browser playback-state checks. These checks do not measure subjective sound quality.
- Checked 28 sitemap entries, 32 distinct internal destinations, anchor targets and route canonicals. The downloaded résumé matched the original bytes. The contact form was not submitted externally.
- No page-width overflow at 320, 375, 390, 768, 1024, 1440 or 1920 CSS pixels on the professional homepage. Reduced-motion checks included the Lunar Lander condition selector and playback of a recorded episode.
- Axe 4.14.1 found zero violations on the professional homepage, Lunar Lander case, research index and arcade homepage for WCAG 2.0/2.1 A and AA tags after fixes. Automated scans cannot establish full accessibility.
- Local project suites passed three Lunar Lander tests, four GameQA tests and two Gamepad tests. Dependency warnings were observed. No fresh training or third-party production integration was run.

## Reproduce

Run the README build and preview commands. In another terminal with Chrome installed, use temporary development tools. The site ships none of these packages.

```sh
npm install --no-save --package-lock=false playwright-core@1.66.1 lighthouse@13.9.1
node checks/browser.cjs
node checks/routes.cjs
npx lighthouse http://127.0.0.1:3000/ --chrome-flags="--headless --disable-gpu" --only-categories=performance,accessibility,best-practices,seo
```

## Remaining checks

Test a hosted preview for Vercel rewrites, HTTP caching, crawler previews and messaging-app link cards. Verify physical iOS and Android audio policies, Safari, Firefox, keyboard traversal with a screen reader and actual device performance. LinkedIn blocked automated destination verification. See [owner review](CONTENT_VERIFICATION.md).
