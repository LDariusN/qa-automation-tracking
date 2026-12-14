# Contributing

Thanks for taking an interest in QA Automation Roadmap.

The project is maintained as a browser-based learning and progress tracker. Contributions should improve correctness, accessibility, maintainability, documentation, or the reliability of its integrations.

## Before opening an issue

- Search existing issues and pull requests for duplicates.
- Include a clear description of the behavior and the expected result.
- For bugs, include browser/OS details and concise reproduction steps.
- Remove credentials, tokens, private profile data, and other sensitive information from logs and screenshots.

## Local development

Requirements: Node.js 22, npm, and network access for the curriculum/profile sync steps.

```bash
npm install
npm run build:curriculum
npm run sync:progress
npx playwright install --with-deps chromium
npm run qa
```

The QA suite reads the generated `fcc-javascript-v9.json` and `fcc-progress.json` files. Run the two generation/sync scripts before running Playwright. The test suite creates visual smoke artifacts in `artifacts/`; these are local test outputs and should not be committed.

If you do not want to synchronize a real freeCodeCamp profile, use a test configuration/profile appropriate to your local environment. Do not commit credentials or private data.

## Pull requests

- Keep changes focused and explain the user-visible or maintenance impact.
- Include reproduction steps for bug fixes.
- Add or update regression coverage when behavior changes.
- Run the browser QA suite and report the result in the PR description.
- Update the README or roadmap when setup, workflows, or supported behavior changes.
- Do not claim compatibility or test coverage that has not been verified.
- Avoid unrelated formatting changes to the large single-file application.

## Review checklist

- [ ] The change has a clear purpose and bounded scope.
- [ ] No secrets or private user data are included.
- [ ] Relevant tests pass locally or any limitation is explained.
- [ ] User-facing documentation is updated when needed.
- [ ] The PR description explains what changed and how it was verified.

## License

The repository currently has no declared license. Please do not assume that contribution grants permission to reuse or redistribute the project outside the rights granted by applicable law. The maintainer must select and publish a license before the project can invite contributions under a defined open-source license.
