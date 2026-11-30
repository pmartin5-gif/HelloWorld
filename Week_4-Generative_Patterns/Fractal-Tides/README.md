# Fractal Tides

An organic drawing that grows from a central seed into fine, irregular branches. Curved paths and uneven forks evoke plant growth, airways, and vascular networks.

![Saved organic branching drawing](organic-preview.png)

## Run

Requires Python 3 with Tkinter. From this folder:

```sh
python3 app.py
```

Growth starts automatically. No third-party Python packages are needed.

## Controls

- **Space** pauses or resumes growth.
- **R** restarts with a new arrangement.
- **Speed** adjusts animation pace; **Zoom** changes the view.
- **S** saves the current drawing as SVG.
- **Escape** closes the window.

To export a finished drawing without opening a window:

```sh
python3 app.py --export my-fractal.svg --seed 8
```

The optional seed makes the arrangement repeatable. An export replaces an existing file at the selected path.

## Files

| File | Contents |
| --- | --- |
| [app.py](app.py) | Desktop animation, controls, and command-line entry point |
| [fractal_geometry.py](fractal_geometry.py) | Branch generation and SVG export |
| [test_geometry.py](test_geometry.py) | Geometry and export checks; run `python3 -m unittest -v test_geometry` |
| `organic.svg`, `organic-preview.png` | Saved organic drawing and raster preview |
| `tree.svg`, `crystal.svg` | Saved drawings from earlier branching studies |

## Other saved drawings

| Tree study | Crystal study |
| --- | --- |
| ![Saved tree-shaped branching study](tree.svg) | ![Saved radial crystal study](crystal.svg) |

These are included outputs; the current app generates the organic branching shown above.
