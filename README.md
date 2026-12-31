# Suryansh Sharma · Engineering portfolio

[Website](https://suryanshxharma.vercel.app/) · [Projects](https://suryanshxharma.vercel.app/projects) · [Research](https://suryanshxharma.vercel.app/research) · [Arcade](https://suryanshxharma.vercel.app/arcade)

I work on reinforcement learning, applied AI and software engineering. This site pairs nine project walkthroughs with interactive demonstrations, independent studies and engineering notes. I also build web applications and automation for small businesses and work with creators on editing and distribution.

![Professional homepage with the animated rose](docs/professional.jpg)

## Where to start

- **Lunar Lander** compares six policies in calm and windy conditions. Inspect episode statistics, watch two recorded runs or try the separate browser simulation.
- **GameQA AI** explains how a Godot bridge feeds playtesting agents and how the test harness reports blockers.
- **Crop disease detection** follows the local hybrid model through interpretation and evaluation, including the limits of the reported validation results.

The portfolio uses a static frontend and a Vercel function for contact messages. Demonstrations illustrate behavior locally. Project backends, model weights and training jobs run separately.

## Local development

Use Node.js 22.12+ from the repository root. The site and build require no package installation.

```sh
node build.mjs
node --test
node preview.mjs 3000 --built
```

Visit [localhost](http://127.0.0.1:3000/). Rebuild after editing. For direct source edits run `node preview.mjs 3000` instead. Use the built preview to test social metadata.

## How it works

The shared HTML shell contains the project cards and native dialogs. Plain JavaScript adds filters, the terminal, interactive demos, motion and audio. The browser router renders detail pages from structured content. A Node build uses the same route catalogue to generate per-page HTML metadata and the sitemap in `dist/`. Vercel serves those files via the rewrites in `vercel.json`.

## Arcade

![Arcade homepage with the radio and mission counter](docs/arcade.jpg)

Choose Arcade or Enter GTA Experience to launch the intro with sound. The intro fades into Flash FM at background volume. Switch stations or mute from the dial. Direct visits start quietly. The professional rose has a separate sound control. Press Escape for the arcade pause menu.

## Documentation

[Architecture](ARCHITECTURE.md) · [Adding projects and articles](MAINTENANCE.md) · [Before and after](PORTFOLIO_AUDIT.md) · [Test results](TEST_REPORT.md) · [Evidence and owner review](CONTENT_VERIFICATION.md) · [Changes](CHANGELOG.md)

## Contact delivery

Set `RESEND_API_KEY` in the Vercel project's production environment and redeploy. Use a sending-only key. Set `RESEND_FROM` to a sender on a verified domain. The default Resend test sender only works when the recipient is the address used for the Resend account. Never include a key in a browser script or the repository.

With a verified `RESEND_FROM`, the contact endpoint sends a branded thank-you after Resend accepts the inquiry. Replies go to the portfolio inbox. Confirmations use fixed copy and a per-address idempotency key for each ten-minute window. The test sender skips visitor confirmations. Open Mail launches a direct email and bypasses the form.

The static preview has no API. Visitors can copy a message or the email address when delivery is unavailable. Run `node --test` for mocked delivery tests. The Chrome checks also intercept contact requests to prevent real sends.
