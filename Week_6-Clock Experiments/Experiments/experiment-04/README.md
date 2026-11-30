# Gentle Rain — Experiment 04

Fine rain falls against black, splashing against invisible clock numerals. Delayed drips fall through the openings in the digits and scatter into small beads.

## Run

Open [index.html](index.html) in a browser. No installation or build is required.

The clock uses local 12-hour time and adapts to resizing. Reduced-motion preferences slow the scene. Watch for splashes and drips to make the hidden numerals visible.

## Files

- [index.html](index.html): browser entry point.
- [style.css](style.css): canvas styling.
- [gentle-rain.js](gentle-rain.js): rain, collision masks, splashes, and settings.
- `tests/rain.cjs`: simulation checks; run `node tests/rain.cjs` from this folder.
- [PUBLISHING.md](PUBLISHING.md): preview and publishing notes.

Change `settings` near the top of `gentle-rain.js` to adjust rain density, speed, drop length, breeze, and splash gravity.
