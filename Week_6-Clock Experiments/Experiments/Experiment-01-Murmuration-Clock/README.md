# Murmuration — A Clock, Briefly

A flock of birds gathers into the current time, holds the shape briefly, and disperses into free flight. The choreography repeats each minute on a full-screen white canvas.

## Run

Open [index.html](index.html) in a browser. No installation, server, or external libraries are required.

The clock uses local 12-hour time. Birds gather during seconds 00–08, hold until about 10.5 seconds, disperse until 17.5 seconds, then fly freely for the rest of the minute. Move the pointer to gently part the flock.

## Files

- [index.html](index.html): browser entry point.
- [style.css](style.css): full-screen canvas styling.
- [clock.js](clock.js): flocking, numeral sampling, and minute choreography.
- `tests/simulation.cjs`: simulation checks; run `node tests/simulation.cjs` from this folder.
- [TECHNICAL_NOTES.md](TECHNICAL_NOTES.md): flock settings and implementation details.

The sketch responds to resizing and reduced-motion preferences. It builds on flocking ideas explored in the [Week 5 project](../../../Week_5-Flock_Poem/README.md).

[View the published clock](https://pmartin5-gif.github.io/HelloWorld/).
