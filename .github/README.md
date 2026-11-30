# GitHub Actions

Workflow definitions for browser-project publishing and the LightBoard build/delivery system. Read each YAML file's inputs and conditions before running it; several workflows can make model requests or publish firmware.

## Workflows

| File | Purpose |
| --- | --- |
| [pages.yml](workflows/pages.yml) | Assemble selected browser projects and deploy a GitHub Pages artifact |
| [lightboard-baseline.yml](workflows/lightboard-baseline.yml) | Compile the historical non-OTA baseline with pinned dependencies |
| [lightboard-api-test.yml](workflows/lightboard-api-test.yml) | Explicit API/connection diagnostics and smoke tests |
| [lightboard-prompt-build.yml](workflows/lightboard-prompt-build.yml) | Generate or reuse a scene, validate it, build an OTA package, and optionally publish |
| [lightboard-publication-test.yml](workflows/lightboard-publication-test.yml) | Exercise saved-response build/publication |
| [lightboard-ota-test.yml](workflows/lightboard-ota-test.yml) | Controlled known-scene OTA infrastructure build/test/publication |
| [lightboard-queue-publish.yml](workflows/lightboard-queue-publish.yml) | Publish an exact saved result bound to a queue attempt |
| [lightboard-email-pilot.yml](workflows/lightboard-email-pilot.yml) | Bind an email/Lab job to generation, compilation, publication, and result recording |
| [lightboard-runtime-update.yml](workflows/lightboard-runtime-update.yml) | Rebuild a supplied saved generation against the runtime without requesting a new scene |

The LightBoard workflows use the top-level `LightBoard_Prompter` working directory. Their detailed operational context is in the [project README](../LightBoard_Prompter/README.md) and [current handoff](../LightBoard_Prompter/RESUME.md). Build/publication success is separate from the board's authenticated healthy-installation report.

## Pages and the folder reorganization

The Pages workflow watches these current source folders on `main`:

- `Week_6-Clock Experiments/Experiments/Experiment-03/`
- `Week_6-Clock Experiments/Experiments/Experiment-06-Flock-Clock/`

Changes in either folder or in `pages.yml` trigger publishing. You can also run **Publish GitHub Pages projects** manually from Actions after the workflow is on the default branch.

| Published location | Build source |
| --- | --- |
| Site root and other preserved pages | Existing site snapshot at commit `5cff6ab1d996dd769b3b6ac808321218375af4f3` |
| `/experiment-03/` | Current Falling Ash source in `Week_6-Clock Experiments/Experiments/Experiment-03/` |
| `/experiment-06/` | Current Flock Clock source in `Week_6-Clock Experiments/Experiments/Experiment-06-Flock-Clock/` |
| `/borkilator/` | Five runtime files from commit `04ffac217a2331ed94a6ccb2294153f863a68f8e`, before that project moved outside HelloWorld |

The image borkilator's pinned files match the external working copy at the time of this repair. They are read from Git history during assembly; a sibling folder on a developer's computer is not available to Actions. Editing that external project does not update this site. To publish a newer image processor here, first make its runtime files available in Git and update the workflow's source/pin deliberately.

Assembly extracts the existing site snapshot into `_site` and replaces only the three project destinations listed above. The original root clock and other snapshot pages are preserved. Only runtime files are included in the three replacement folders; tests and development notes stay out. Adding another browser project or updating the root clock requires an explicit publishing change.

Commit and push the workflow repair along with any intended source changes to `main`. The update becomes public after both build and deployment succeed. Local verification of the assembly does not establish a successful hosted deployment.
