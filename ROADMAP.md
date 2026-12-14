# Project roadmap

This roadmap describes possible next steps for QA Automation Roadmap. Items are intentions, not release commitments. Work should be prioritized by user impact and verified with regression coverage.

## Current foundation

- [x] Phase-based learning roadmap and progress tracking.
- [x] Learned / Recall / Apply mastery workflow.
- [x] Learning dashboard with activity and review-oriented views.
- [x] freeCodeCamp JavaScript v9 curriculum generation.
- [x] Public-profile progress synchronization.
- [x] Shared resource-sync observation helpers.
- [x] Playwright browser regression suite.
- [x] GitHub Actions QA, Pages deployment, and guarded first-release workflows.

## Next priorities

### Reliability and maintainability
- [ ] [#4 Add focused unit tests for resource-sync parsing edge cases](https://github.com/LDariusN/qa-automation-tracking/issues/4)
- [x] Add a committed npm lockfile and move CI to deterministic `npm ci` installs.
- [x] Add a documented data-validation step for generated curriculum and progress files.
- [ ] Review external integrations for API changes, rate limits, and graceful failure behavior.
- [ ] Split the large single-page application into maintainable modules without changing behavior.
- [ ] Add focused unit tests for resource-sync helpers alongside end-to-end coverage.

### User experience and accessibility
- [ ] [#5 Expand keyboard and accessible-name regression coverage](https://github.com/LDariusN/qa-automation-tracking/issues/5)
- [ ] Audit keyboard navigation and visible focus across all interactive areas.
- [ ] Review color contrast and semantic labels for progress and mastery controls.
- [ ] Add clear empty, loading, stale-data, and sync-error states for integrations.
- [ ] Validate the main workflows across current desktop and mobile browsers.

### Documentation
- [ ] [#6 Document the 14 resource adapters and their sync requirements](https://github.com/LDariusN/qa-automation-tracking/issues/6)

### Open-source readiness
- [x] Select and publish an explicit open-source license.
- [x] Document setup, project structure, testing, and contribution expectations.
- [x] Add issue templates and a release checklist.
- [ ] Publish a first versioned release after license and verification work is complete.

## Prioritization

Correctness, privacy, and reproducible builds take priority over new integrations or cosmetic features. Roadmap items should only be marked complete after implementation and verification.
