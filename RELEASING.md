# Release checklist

There are no published releases yet. Do not tag a release until the following checks are complete.

## Before the first release

- [ ] The maintainer has selected and committed an explicit open-source license.
- [ ] A real package-lock.json has been generated with npm and committed.
- [ ] CI uses npm ci and passes on the release commit.
- [ ] The Pages build and deployment workflow succeeds.
- [ ] README setup instructions have been followed from a clean checkout.
- [ ] Generated curriculum and progress data validate successfully.
- [ ] The maintainer has reviewed the application for accidental secrets or personal data.
- [ ] Version number and release notes accurately describe the shipped state.

## Publishing

1. Update the version in package.json if the project version is being tracked there.
2. Update CHANGELOG.md with user-visible changes and known limitations.
3. Confirm all required GitHub Actions checks are green on main.
4. Create an annotated tag matching the version (for example, v0.1.0).
5. Publish GitHub release notes that link to the tag and describe verification evidence.
6. Confirm the GitHub Pages deployment is healthy after release.
