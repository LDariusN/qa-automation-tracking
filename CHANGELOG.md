# Changelog

All notable changes to QA Automation Roadmap will be documented here.

## [0.1.0] - Unreleased

### Added
- Public MIT licensing and contributor/security/release documentation.
- Reproducible npm installation using a committed lockfile and `npm ci`.
- Issue templates, pull-request checklist, and contributor roadmap.
- Accessible name for the freeCodeCamp username field.
- Playwright regression assertion for the freeCodeCamp username field's accessible name.

### Changed
- Documented the verified roadmap size: 14 phases and 83 roadmap units.
- Reduced scheduled GitHub Pages refresh from every five minutes to once daily; manual refresh remains available.
- Strengthened freeCodeCamp generated-data validation and added CI job timeouts.

### Verification
- Roadmap QA: see the successful GitHub Actions run linked from the repository's Actions page.
- The release should only be published after the latest main-branch QA and Pages deployment workflows pass.
