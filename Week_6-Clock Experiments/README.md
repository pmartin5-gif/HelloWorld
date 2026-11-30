# Week 6 — Clock Experiments

Different ways to make local time visible through pixels, flocking, accumulation, and rain.

## Folder guide

| Folder | Approach |
| --- | --- |
| [Nested Loop & Clock — Hand-Coded](Nested%20Loop%20%26%20Clock%20-%20Hand-Coded/README.md) | A p5.js grid whose cells gradually reveal a 24-hour clock |
| [Experiments](Experiments/README.md) | Independent Canvas clocks: Murmuration, Passing Time, Falling Ash, Gentle Rain, and Flock Clock |

Open the chosen sketch's `index.html` in a browser. These folders contain their browser dependencies or use the native Canvas API; they need no shared build. Each clock uses the computer's local time.

The hand-coded folder retains the author's learning notes. The experiments have their own behavior descriptions and Node.js simulation checks. See the [experiment guide](Experiments/README.md) for differences and commands.

## Publishing after the reorganization

The repository's [Pages workflow](../.github/workflows/pages.yml) uses the current `Week_6-Clock Experiments/Experiments/` source paths. Changes to Falling Ash (03) or Flock Clock (06) on `main` trigger deployment at the existing `/experiment-03/` and `/experiment-06/` URLs. The workflow can also be run manually from Actions.

The earlier root clock and other published pages are preserved from the existing site snapshot. The image borkilator, now outside this repository, is preserved at `/borkilator/` using a pinned copy from Git history. See the [Actions guide](../.github/README.md#pages-and-the-folder-reorganization) for the exact sources and how to update them.

Local edits become public only after they are committed, pushed, and successfully deployed. The other local clock experiments are not automatically added to the site.
