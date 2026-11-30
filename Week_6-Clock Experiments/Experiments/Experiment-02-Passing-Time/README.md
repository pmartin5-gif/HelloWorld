# Passing Time

Charcoal birds fly diagonally overhead. Some slow down as they cross invisible clock numerals, making the time subtly visible through a denser gathering of birds.

## Run

Open [index.html](index.html) in a browser. No installation, server, or external libraries are required.

The local 12-hour time is continuously present. The numeral mask blends into the next minute, and the canvas follows window resizes. Reduced-motion preferences slow the scene.

## Files and settings

- [index.html](index.html): browser entry point.
- [style.css](style.css): canvas styling.
- [passing-time.js](passing-time.js): bird movement, time masks, and configuration.
- `tests/simulation.cjs`: simulation checks; run `node tests/simulation.cjs` from this folder.
- [TECHNICAL_NOTES.md](TECHNICAL_NOTES.md): detailed movement and configuration notes.

Change the `settings` object in `passing-time.js` to adjust population, flight direction, slowing, and the percentage of birds affected by the digits. The effect is deliberately subtle and is best seen in motion.
