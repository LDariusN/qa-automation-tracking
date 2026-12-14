# QA Automation Roadmap

A browser-based learning and progress tracker built by its maintainer to plan and measure a structured transition into QA automation. It is designed for individual QA learners who need a practical roadmap, evidence-based mastery checks, review reminders, career-preparation resources, and optional learning-progress integrations.

> **Project status:** Personal project maintained by its primary maintainer. The project is MIT-licensed; no versioned release has been published yet.

## What it does

- **Structured roadmap:** 14 learning phases with 83 trackable roadmap units.
- **Mastery workflow:** each roadmap unit can be marked Learned, Recall, and Apply; the UI reports mastery when all required steps are complete.
- **Progress dashboard:** learning activity, XP/level, streak and review-oriented views.
- **freeCodeCamp integration:** generates the JavaScript v9 curriculum from freeCodeCamp's public curriculum data and can synchronize completed challenge IDs from a public profile.
- **Resource sync framework:** adapters for supported external learning and activity sources, with automatic, configured, or manual sync modes.
- **Browser QA:** Playwright regression checks exercise core dashboard, progress, persistence, integration, and responsive-layout behavior.
- **GitHub Actions:** automated browser QA and GitHub Pages build/deployment workflows.

The curriculum and progress counts are generated from upstream data. They can change as freeCodeCamp updates its curriculum or as the configured profile completes more challenges; avoid treating a past count as a permanent project metric.

## Live project

- Repository: [LDariusN/qa-automation-tracking](https://github.com/LDariusN/qa-automation-tracking)
- Browser app: served from the repository's GitHub Pages deployment when Pages is enabled.
- CI: [GitHub Actions](https://github.com/LDariusN/qa-automation-tracking/actions)

## Requirements

- Node.js 22 (the version used by CI).
- npm.
- Chromium, installed through Playwright for browser tests.
- Network access when generating the curriculum or synchronizing the freeCodeCamp profile.

## Local setup

Clone the repository and install the exact dependency versions recorded in the lockfile:

```bash
git clone https://github.com/LDariusN/qa-automation-tracking.git
cd qa-automation-tracking
npm ci
```

Generate the current freeCodeCamp JavaScript v9 curriculum:

```bash
npm run build:curriculum
```

Configure the freeCodeCamp username in `fcc-config.json` if you want to synchronize a public profile. The profile's public timeline must be visible. Then run:

```bash
npm run sync:progress
```

Install Chromium and run the browser regression suite:

```bash
npx playwright install --with-deps chromium
npm test
```

The QA script expects the generated `fcc-javascript-v9.json` and `fcc-progress.json` files. Generate them before running the suite. Browser screenshots and other smoke-test artifacts are written to `artifacts/`.

## GitHub Actions

Three workflows are included:

- **Roadmap QA** runs on pushes and pull requests targeting `main`, and can also be started manually. It generates curriculum/progress data, installs Chromium, and runs Playwright.
- **Deploy QA Automation Roadmap** builds and deploys the GitHub Pages site on pushes to `main`, on a daily scheduled refresh, or when manually dispatched.
- **Publish first release** publishes `v0.1.0` only after a successful main-branch Pages deployment and a passing Roadmap QA run for the same commit; it skips duplicate releases.

Scheduled GitHub Actions runs can be delayed by GitHub. Use workflow dispatch when you need an immediate refresh.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Main browser application and roadmap UI |
| `resource-sync.js` | Shared external-resource observation and sync helpers |
| `phase13-interview-cv.html` | Standalone interview and CV preparation companion |
| `package.json` | Project metadata, scripts, and pinned Playwright dependency |
| `package-lock.json` | Exact npm dependency resolution for reproducible installs |
| `CHANGELOG.md` | User-visible changes and release notes |
| `.env.example` | Placeholder-only example for optional environment configuration |
| `scripts/build-fcc-curriculum.mjs` | Fetches and assembles freeCodeCamp JavaScript v9 curriculum data |
| `scripts/update-fcc-progress.mjs` | Reads the configured public freeCodeCamp profile and writes progress data |
| `tests/qa-playwright.mjs` | End-to-end browser regression suite |
| `.github/workflows/qa.yml` | Pull request and push QA workflow |
| `.github/workflows/pages.yml` | GitHub Pages build and deployment workflow |
| `.github/workflows/release.yml` | Guarded first-release workflow |
| `RELEASE_NOTES_v0.1.0.md` | Prepared notes for the first public release |
| `fcc-config.json` | freeCodeCamp profile configuration |

Generated curriculum/progress JSON, browser artifacts, and installed dependencies are not source-of-truth files; the workflows generate the data they need.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the local workflow and pull-request expectations. Proposed work is tracked in [ROADMAP.md](ROADMAP.md) and the [project roadmap issue](https://github.com/LDariusN/qa-automation-tracking/issues/7). Good first contributions: [resource-sync edge tests](https://github.com/LDariusN/qa-automation-tracking/issues/4), [keyboard/accessibility checks](https://github.com/LDariusN/qa-automation-tracking/issues/5), and [resource-adapter documentation](https://github.com/LDariusN/qa-automation-tracking/issues/6). First-release gates are documented in [RELEASING.md](RELEASING.md).

## Security

Please do not publish API keys, access tokens, passwords, or personal account data in issues or pull requests. See [SECURITY.md](SECURITY.md) for reporting guidance.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE) for the full terms.
