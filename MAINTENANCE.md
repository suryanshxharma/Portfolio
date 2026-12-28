# Maintaining the portfolio

## Add a project

1. Copy a project record in `src/data/portfolio-data.js`. Give it a permanent lowercase slug, unique mission and dossier identifiers, cardId and dialogId. Set featured deliberately. Update the project count and featured assertions in the tests when the inventory changes.
2. Write the problem, intended users, personal contribution, architecture, implementation decisions, evaluation and limitations. Set executionType to explain what runs in the portfolio. Use a public githubUrl only for matching code.
3. Add a matching key to `src/data/evidence.js` with tradeoff, evidence and reproduce. Optional commands, source and label can link a reproducible run. Distinguish a planned experiment from observed results. Record the dataset, split, units, seeds, baseline and artifact revision when available.
4. Add the matching card and dialog in `index.html`. Keep heading IDs unique. Bind the demo in `script.js`, provide keyboard controls and reset it when closed. Update terminal commands, mission copy and any hardcoded counts. Extend `checks/browser.cjs` to exercise it.
5. Category buttons and technology options derive from the records. For future cloud, DevOps or MLOps work, supply actual infrastructure configuration, deployment logs or model evaluation artifacts. Never include credentials or private client data.

## Add a study or article

Copy a study under `research.studies` and give it a unique slug and valid projectSlug. Supply the question and hypothesis in the matching evidence record. Describe setup, metrics, baselines, outcomes, limitations, references and reproduction. Keep independent work labeled unpublished until there is a public publication record.

For an engineering note, copy an entry in `articles`. Edit the slug, title, category, reading time, summary and body fields. Check the rendered article and its links. Project, study and article routes are generated from these arrays. For a new top-level route also update pages.js, the router and vercel.json.

## Credentials and work

Add verified roles to `employment` in evidence.js using role, organization, dates and outcome. Update the freelance timeline directly in index.html. Add verified AWS credentials with title and verificationUrl in awsCredentials. Empty groups stay hidden. Check the public issuer page first. Add merged contributions as [owner/repo, PR number, summary] after confirming author and merged status. Edit the separate Infosys list only with résumé or issuer evidence.

## Release checks

Run `node build.mjs`, copy `dist/sitemap.xml` to `sitemap.xml` when paths change and run `node --test`. Use a fresh output directory for releases to avoid retaining deleted assets. Refresh 1200 × 630 social screenshots when the design changes. Follow [the browser checks](TEST_REPORT.md). Confirm the production origin across build.mjs, index.html, router.js and robots.txt before changing domains.
