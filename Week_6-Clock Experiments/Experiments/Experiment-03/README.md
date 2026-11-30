# Falling Ash — Experiment 03

White flakes drift against black and settle on the invisible edges of a clock. Piles gradually reveal the numerals, while passing gusts lift exposed ash back into the air.

## Run

Open [index.html](index.html) in a browser. No installation or build is required. Give the ash time to accumulate.

The clock displays local 12-hour time. When a digit changes, its ash falls away; resizing rebuilds the scene. Reduced-motion preferences slow the animation.

## Files

- [index.html](index.html): browser entry point.
- [style.css](style.css): full-screen canvas styling.
- [falling-ash.js](falling-ash.js): particle motion, numeral collisions, settling, and wind.
- `tests/`: simulation checks and a `legacy/` folder containing the earlier settling model.
- [TECHNICAL_NOTES.md](TECHNICAL_NOTES.md): physics, settings, and validation details.
- [PUBLISHING.md](PUBLISHING.md): publishing instructions.

Adjust `settings` near the top of `falling-ash.js` to change particle count, settling resolution, gravity, and wind. Run `node tests/grid.cjs` from this folder for the core simulation checks.

[View the published clock](https://pmartin5-gif.github.io/HelloWorld/experiment-03/).
