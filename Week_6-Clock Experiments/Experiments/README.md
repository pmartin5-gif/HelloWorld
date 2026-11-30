# Clock Experiments

Independent browser sketches exploring how movement and density can reveal time. Open any experiment's `index.html` directly; these sketches use the native Canvas API and have no external library or build dependency.

| Experiment | What to look for | Main script | Headless check |
| --- | --- | --- | --- |
| [01 — Murmuration](Experiment-01-Murmuration-Clock/README.md) | Birds briefly form the time during the first part of each minute, then disperse | `clock.js` | `node tests/simulation.cjs` |
| [02 — Passing Time](Experiment-02-Passing-Time/README.md) | Overhead birds slow inside invisible digits, revealing time through density | `passing-time.js` | `node tests/simulation.cjs` |
| [03 — Falling Ash](Experiment-03/README.md) | White flakes accumulate on invisible digit ledges; a sand grid handles settling and wind releases grains | `falling-ash.js` | `node tests/grid.cjs` |
| [04 — Gentle Rain](experiment-04/README.md) | Rain splashes against invisible digits and drips through their openings | `gentle-rain.js` | `node tests/rain.cjs` |
| [06 — Flock Clock](Experiment-06-Flock-Clock/README.md) | A Murmuration variation in which 20% of birds can periodically defy shared rules | `clock.js` | `node tests/simulation.cjs` |

The sequence intentionally skips 05: earlier project notes record that it became the image borkilator, which is outside the current HelloWorld folder.

## Working with an experiment

Each folder contains its own HTML, CSS, script, and tests. Run the listed check from inside that experiment with Node.js. Experiment 03 also documents edge-handoff, wind, and benchmark checks; its `tests/legacy/` folder preserves the retired column-based model.

All clocks display local 12-hour time. They respond to viewport changes and reduced-motion preferences. The two formation-based flock clocks also respond to the pointer. Configuration lives near the top of each main script.

Headless checks use mocked drawing or synthetic numeral masks. Preview in a browser to assess motion and lettering. For published destinations and deployment instructions, see the [week overview](../README.md#publishing-after-the-reorganization).
