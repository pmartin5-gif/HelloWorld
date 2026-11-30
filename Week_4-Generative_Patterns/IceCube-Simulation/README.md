# South Pole / IceCube

An illustrative particle animation showing a wave arriving from space, traveling through Antarctic ice, and sometimes producing light near an underground detector. The colored paths remain visible as the scene develops.

## Run

Use a Python environment compatible with py5 and Java 17 or newer. From this folder:

```sh
python -m pip install -r requirements.txt
python icecube.py
```

The animation opens in a desktop window. No external image or data files are required.

## Controls and display

- **Space** pauses or resumes.
- **R** clears the paths and starts a fresh wave.
- **H** shows or hides the explanatory labels.

Ochre paths represent protons, teal paths photons, violet paths neutrinos, and slate-blue paths muons. Blue light and sensor flashes illustrate detection from charged secondary particles.

## Files

- [icecube.py](icecube.py): particle movement, detector drawing, interaction effects, and controls.
- [requirements.txt](requirements.txt): py5 and NumPy dependencies.
- [SIMULATION_NOTES.md](SIMULATION_NOTES.md): model assumptions, settings, and scientific references.

The scene is an artistic explanation with exaggerated event frequencies and simplified interactions, rather than a calibrated physics simulation.
