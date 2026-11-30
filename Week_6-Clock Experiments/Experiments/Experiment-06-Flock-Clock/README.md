# Flock Clock — Experiment 06

A variation on [Murmuration](../Experiment-01-Murmuration-Clock/README.md) in which 20% of the birds can periodically break away from the shared flocking rules. Their independent paths interrupt the flock as it gathers into a clock and disperses again.

## Run

Open [index.html](index.html) in a browser. No installation, server, or external libraries are required.

The clock displays local 12-hour time. Each minute, the flock gathers during seconds 00–08, holds briefly, disperses until about 17.5 seconds, then flies freely. The independent birds follow their own cycles and can depart and rejoin throughout the animation. Move the pointer to part the flock.

## Files

- [index.html](index.html): browser entry point.
- [style.css](style.css): full-screen canvas styling.
- [clock.js](clock.js): flocking, clock choreography, and individual departures.
- `tests/simulation.cjs`: simulation checks; run `node tests/simulation.cjs` from this folder.
- [TECHNICAL_NOTES.md](TECHNICAL_NOTES.md): flock settings and behavior details.
- `documentation.md`, `baseline.sha256.json`: development notes and the starting source snapshot.

The canvas adapts to resizing and reduced-motion preferences.

[View the published clock](https://pmartin5-gif.github.io/HelloWorld/experiment-06/).
