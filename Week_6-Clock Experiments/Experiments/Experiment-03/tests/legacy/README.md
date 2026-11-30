# Falling Ash — Earlier Settling Model

An archived version of Falling Ash that stores deposits in columns and models sliding along their surfaces. It provides a comparison with the current sand-grid implementation.

## Contents

- [falling-ash.js](falling-ash.js): the earlier particle and settling implementation.
- `tests/`: simulation, piling, wind, and benchmark harnesses for this model.
- [MODEL_NOTES.md](MODEL_NOTES.md): detailed behavior, references, and recorded measurements.

## Run a check

From this folder, with Node.js installed:

```sh
node tests/simulation.cjs
```

These checks target the archived model and are separate from the current app's tests. To open the working clock, use [Experiment 03](../../README.md).
