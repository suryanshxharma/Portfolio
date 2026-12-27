# Suryansh Sharma · Portfolio

**AI/ML Engineer & Technical Growth Builder**

I build AI systems and automate workflows for engineering teams and founders. I also work with creators on video editing, storytelling and distribution. This portfolio brings those projects together with interactive demos, research notes and a playable arcade mode.

[Live portfolio](https://suryanshxharma.vercel.app/) · [Projects](https://suryanshxharma.vercel.app/projects) · [Research](https://suryanshxharma.vercel.app/research) · [Writing](https://suryanshxharma.vercel.app/blog) · [Résumé](https://suryanshxharma.vercel.app/Suryansh_Sharma_Resume.pdf) · [Contact](https://suryanshxharma.vercel.app/contact)

[![Professional homepage with a rose made of animated characters](docs/professional.jpg)](https://suryanshxharma.vercel.app/)

## Explore the projects

Each case study covers the problem, architecture, evaluation and limitations. Choose **Launch Interactive Demo** to try it. The demos run in the browser and use simulations or recorded results where a full model or game engine would otherwise be required.

| Case study | What to try |
| --- | --- |
| [Explainable Crop Disease Detection](https://suryanshxharma.vercel.app/projects/crop-disease-detection) | Reveal the Grad-CAM heatmap and vary the number of dropout passes. |
| [Lunar Lander RL Studio](https://suryanshxharma.vercel.app/projects/lunar-lander-rl) | Compare a policy rewarded for hovering with one trained to land. |
| [GameQA AI](https://suryanshxharma.vercel.app/projects/gameqa-ai) | Pick a testing persona and inspect a simulated game audit. |
| [Gamepad AI](https://suryanshxharma.vercel.app/projects/gamepad-ai) | Toggle movement optimizations to see how they affect frame count and clear time. |
| [Stock Price Prediction](https://suryanshxharma.vercel.app/projects/stock-price-prediction) | Compare GRU and LSTM price errors with directional accuracy. |
| [Typewise AI Growth Agent](https://suryanshxharma.vercel.app/projects/typewise-growth-agent) | Follow a simulated lead from discovery to an outreach draft. |
| [ExamBro AI Copilot](https://suryanshxharma.vercel.app/projects/exambro-copilot) | Answer a practice question and review the explanation. |
| [BillFlow WA](https://suryanshxharma.vercel.app/projects/billflow-wa) | Enter an amount and generate a sample UPI receipt. |
| [Zen Study Suite](https://suryanshxharma.vercel.app/projects/zen-study-suite) | Start a focus timer and try the ambient sound controls. |

## Try the two modes

**Professional** opens by default for first-time visitors. Filter projects by category and technology, or select **Sound** and **Bloom** to hear the rose form. The rose uses a 3D projection rendered on a 2D canvas. Its soundscape is generated with the Web Audio API.

**[Arcade](https://suryanshxharma.vercel.app/arcade)** turns the same projects into missions. Select **Enter GTA Experience** on the homepage for the eight-second intro with sound. Flash FM fades in beneath the opening sting and continues at a lower volume. The radio dial switches between four original instrumental tracks, from synthwave to hard rock and West Coast hip-hop. Closing the dial keeps the music playing. Returning to Professional stops it.

[![Arcade homepage with palm trees, a six-star reputation meter and radio controls](docs/arcade.jpg)](https://suryanshxharma.vercel.app/arcade)

| Control | Action |
| --- | --- |
| Shift + P | Switch modes without replaying the intro. |
| Esc | Skip the intro, dismiss the active dialog or toggle the arcade pause menu. |
| [Terminal](https://suryanshxharma.vercel.app/terminal) | Try `help`, `projects`, `open lunar-lander-rl`, `research` or `dossier`. |
| ↑ / ↓ and Tab | Recall previous terminal commands and complete a partial command. |

Both modes use a dark color scheme and respect reduced-motion preferences. Mode and accent preferences are stored locally when browser storage is available.

## Run locally

Use Node.js 22 or newer. The site uses plain HTML, CSS and JavaScript. No build step, API keys or runtime packages are required.

```sh
git clone https://github.com/suryanshxharma/Portfolio.git
cd Portfolio
node preview.mjs
```

Open [localhost](http://127.0.0.1:3000/). The preview server reads the path rewrites from `vercel.json` and supports byte-range requests for audio. Use the server so nested URLs and root-relative assets resolve correctly.

## Test and deploy

Run the source, route and asset checks from the repository root.

```sh
node --test
```

For the optional browser checks, keep the preview running on port 3000 and open a second terminal. The suite uses an installed copy of Google Chrome.

```sh
npm install --no-save --package-lock=false playwright-core
node checks/browser.cjs
```

Vercel deploys the linked GitHub repository from `main`. The [routing configuration](vercel.json) serves `index.html` for portfolio routes. After a release, refresh a [nested case study](https://suryanshxharma.vercel.app/projects/lunar-lander-rl) directly and check audio playback in Arcade.

## Maintain the portfolio

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Homepage sections, project cards, demo dialogs and metadata |
| [style.css](style.css) | Layout, responsive controls, animation and mode styling |
| [script.js](script.js) | Terminal, demos, arcade state, radio and procedural rose |
| [src/data/portfolio-data.js](src/data/portfolio-data.js) | Project details, research studies, engineering notes and skills |
| [src/core/router.js](src/core/router.js) | History navigation and detail views |
| [audio/](audio/) and [pics/](pics/) | Local music, sound effects, artwork and WebP derivatives |

For content changes, update the shared data and the corresponding card, dialog and terminal copy. Add new routes to the [sitemap](sitemap.xml). The [maintenance guide](MAINTENANCE.md) covers new projects, notes and audio.

[Architecture](ARCHITECTURE.md) · [Test report](TEST_REPORT.md) · [Content verification](CONTENT_VERIFICATION.md) · [Changelog](CHANGELOG.md)

## Work with me

For engineering roles, freelance projects or collaborations, [email me](mailto:suryanshxharma@gmail.com) or [connect on LinkedIn](https://linkedin.com/in/suryanshxharma).
