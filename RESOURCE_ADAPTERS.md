# Resource adapter reference

The dashboard registers 14 roadmap activity sources. These are **not 14 external service integrations**: five entries observe activity from external platforms, while nine entries record progress completed directly in the local roadmap.

## External platform sources

| Dashboard source | Phase | Mode | What is observed | Setup and limitations |
| --- | ---: | --- | --- | --- |
| freeCodeCamp — JavaScript | 1 | Automatic progress | Completed JavaScript v9 challenge IDs from the configured public freeCodeCamp profile snapshot. | Set the username in `fcc-config.json` for the progress-sync script. The profile timeline must be public. The workflow refreshes the generated snapshot; private profile data is not accessed. |
| freeCodeCamp — TypeScript full course | 2 | Automatic playback progress | Playback progress for the tracked YouTube course when watched through the roadmap's embedded player. | Use the player in the roadmap. This does not read a private YouTube account or general YouTube watch history. |
| GitHub Skills | 3 | Configured activity | Changes to public repositories whose names match the GitHub Skills naming convention for the configured owner. | Enter a GitHub owner or Skills repository in the dashboard. Reads public GitHub repository metadata; it does not access private activity. |
| Postman | 6 | Configured activity | Workspace and collection metadata, including identifiers and update timestamps. | Supply a Postman API key; optionally choose a workspace. The key is held in browser session storage by default. Persistent remembering is opt-in. Never commit or share the key. |
| GitHub Actions | 8 | Automatic activity | Successful, non-scheduled workflow runs for the repository configured in the app. | Reads public GitHub Actions run metadata. Scheduled runs are excluded from activity detection. |

## Local roadmap sources

The following nine entries are **manual/local progress signals**, not external integrations. They record when a user completes a roadmap unit in the app; they do not connect to a third-party service.

| Dashboard source | Phase | What is recorded |
| --- | ---: | --- |
| Roadmap phase 4 | 4 | Local completion activity for phase 4 units. |
| Roadmap phase 5 | 5 | Local completion activity for phase 5 units. |
| Roadmap phase 7 | 7 | Local completion activity for phase 7 units. |
| Roadmap phase 9 | 9 | Local completion activity for phase 9 units. |
| Roadmap phase 10 | 10 | Local completion activity for phase 10 units. |
| Roadmap phase 11 | 11 | Local completion activity for phase 11 units. |
| Roadmap phase 12 | 12 | Local completion activity for phase 12 units. |
| Roadmap phase 13 | 13 | Local completion activity for phase 13 units. |
| Roadmap phase 14 | 14 | Local completion activity for phase 14 units. |

## Privacy and troubleshooting

- External sync uses the public or user-configured information described above. It is not a general account-history collector.
- Postman API credentials are not required for the rest of the roadmap. If used, keep the key in the browser and do not place it in source files, screenshots, issues, or pull requests.
- A configured source can show no activity until it has been connected and a new observation is available.
- The first observation is generally treated as a baseline so that existing historical items are not incorrectly counted as new learning activity.
- If a platform API is unavailable, the corresponding sync may fail; local roadmap tracking remains available.
- The dashboard's mode labels describe the current detection method, not a guarantee that a platform connection is active.

See [CONTRIBUTING.md](CONTRIBUTING.md) for development and test instructions.
