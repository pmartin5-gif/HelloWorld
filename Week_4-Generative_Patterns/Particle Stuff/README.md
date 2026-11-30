# Particle Studies — Cosmic Passage

Python/py5 sketches that draw particle trajectories. The current animation launches a single burst of colored paths through abstract gravity, dust, and magnetic regions.

## Files

| File | Role |
| --- | --- |
| [cosmic_particles.py](cosmic_particles.py) | Current Cosmic Passage simulation and controls |
| [particles.py](particles.py) | Commented launcher for `cosmic_particles.py` |
| [particles_original.py](particles_original.py) | Earlier monochrome study: 1,000 moving particles with arrowheads and recorded paths |
| [requirements-cosmic.txt](requirements-cosmic.txt) | Python dependencies: py5 and NumPy |
| [COSMIC_PARTICLES.md](COSMIC_PARTICLES.md) | Detailed behavior, controls, settings, and environment notes |

## Run

Use a Python environment compatible with py5 and a compatible Java installation; the existing project notes specify Java 17 or newer. From this folder:

```sh
python -m pip install -r requirements-cosmic.txt
python cosmic_particles.py
```

`python particles.py` launches the same current simulation. Use `python particles_original.py` to open the earlier study instead.

In Cosmic Passage, **Space** pauses/resumes and **R** clears the drawing and starts a fresh burst with a newly randomized source and scene. Paths remain visible until reset. The original study is separate and does not implement these controls.

These are illustrative artistic models. See [COSMIC_PARTICLES.md](COSMIC_PARTICLES.md) for simplified interactions and customization options. The related [IceCube study](../IceCube-Simulation/README.md) uses a separate script and requirements file.
