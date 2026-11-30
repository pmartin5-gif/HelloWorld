# Nested Loop Clock — Hand-Coded

A p5.js clock made from a grid of colored cells. A nested loop selects one cell per frame to recolor, gradually revealing the current 24-hour `HH:MM` time.

## Run

Open [index.html](index.html) in a browser. The p5.js library is included; no installation or build step is needed.

Allow about 20 seconds for the 50 × 25 grid to fill. The display uses local time and refreshes progressively as the scan passes through the cells.

## Files

- [index.html](index.html): browser entry point.
- [Nested loops example.js](Nested%20loops%20example.js): grid, numeral shapes, cell scanning, and drawing.
- `libraries/p5.min.js`: bundled p5.js.
- [PROCESS.md](PROCESS.md): the author's notes on learning the code with AI tutoring.
