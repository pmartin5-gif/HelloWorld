# GitHub Actions

Automation for publishing the browser projects and building LightBoard firmware.

## Contents

The [workflows](workflows/) folder contains the workflow definitions:

| Workflow | Purpose |
| --- | --- |
| [pages.yml](workflows/pages.yml) | Build and publish the browser-project site with GitHub Pages |
| `lightboard-baseline.yml`, `lightboard-api-test.yml` | Baseline firmware builds and API diagnostics |
| `lightboard-prompt-build.yml`, `lightboard-publication-test.yml`, `lightboard-ota-test.yml` | Scene builds, publication checks, and OTA testing |
| `lightboard-queue-publish.yml`, `lightboard-email-pilot.yml` | Queued and email-driven firmware delivery |
| `lightboard-runtime-update.yml` | Rebuild a saved scene against the device runtime |

## Run a workflow

Open the repository's **Actions** tab, choose a workflow, and use **Run workflow** when available. The Pages workflow also runs automatically when its selected project sources change on `main`.

See [PUBLISHING.md](PUBLISHING.md) for browser-site destinations and publishing details. LightBoard workflow usage is documented in the [LightBoard project](../LightBoard_Prompter/README.md).
