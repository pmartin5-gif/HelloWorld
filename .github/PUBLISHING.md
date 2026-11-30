# Publishing Browser Projects



The Pages workflow watches these current source folders on `main`:

- `Week_6-Clock Experiments/Experiments/Experiment-03/`
- `Week_6-Clock Experiments/Experiments/Experiment-06-Flock-Clock/`
- `Final_data-transparency/` (`index.html` and `data/`)

Changes in any of these or in `pages.yml` trigger publishing. You can also run **Publish GitHub Pages projects** manually from Actions after the workflow is on the default branch.

| Published location | Build source |
| --- | --- |
| Site root and other preserved pages | Existing site snapshot at commit `5cff6ab1d996dd769b3b6ac808321218375af4f3` |
| `/experiment-03/` | Current Falling Ash source in `Week_6-Clock Experiments/Experiments/Experiment-03/` |
| `/experiment-06/` | Current Flock Clock source in `Week_6-Clock Experiments/Experiments/Experiment-06-Flock-Clock/` |
| `/data-transparency/` | Current `Final_data-transparency/index.html` plus its `data/*.json` files |
| `/borkilator/` | Five runtime files from commit `04ffac217a2331ed94a6ccb2294153f863a68f8e`, before that project moved outside HelloWorld |

The image borkilator is published from a pinned version of its runtime files. They are read from Git history during assembly; a sibling folder on a developer's computer is not available to Actions. Editing that external project does not update this site. To publish a newer image processor here, first make its runtime files available in Git and update the workflow's source/pin deliberately.

Assembly extracts the existing site snapshot into `_site` and replaces only the four project destinations listed above. The original root clock and other snapshot pages are preserved. Only runtime files are included in the replacement folders; tests and development notes stay out. Adding another browser project or updating the root clock requires an explicit publishing change.

Commit and push intended source or workflow changes to `main`. The update becomes public after both build and deployment succeed.
