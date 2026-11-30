# Form + Code — Diffusion-Limited Aggregation

Random walkers gradually stick to a central seed, building a branching black pattern on white.

![Example output from the Python aggregation simulation](aggregation-preview.png)

*Output of the included Python model with a 320 × 220 grid, 8,000 particles, and seed 8.*

## Files

- `aggregation-preview.png`: example output from the Python simulation.
- [Diffusion-limited aggregation.java](Diffusion-limited%20aggregation.java): the original Processing sketch, credited to Casey Reas, Chandler McWilliams, and LUST, *Form+Code in Design, Art, and Architecture* (2010). It uses Processing's Java mode and API.
- [diffusion_limited_aggregation.py](diffusion_limited_aggregation.py): an animated Python/Tkinter adaptation, with a simulation class and command-line settings.

## Run the Python version

Requires Python 3 with Tkinter; no third-party Python packages are used. From this folder:

```sh
python3 diffusion_limited_aggregation.py
```

Defaults: a 512 × 350 simulation grid, display scale of 2, and 20,000 particles. Press Escape or close the window to exit. Use a smaller particle count if updates are slow:

```sh
python3 diffusion_limited_aggregation.py --particles 5000 --seed 8
```

Other options are `--width`, `--height`, and `--scale`. Run with `--help` to see all settings. The seed makes the random sequence repeatable.

To explore the original version, copy its source into a Processing Java-mode sketch. The `.java` file is preserved as reference material and uses Processing functions rather than a standalone Java `main` method.
