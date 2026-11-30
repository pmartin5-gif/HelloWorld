# Triangle Hero — Hand-Coded Prototype

An early timing game on an 800 × 800 p5.js canvas. A white rectangle moves across the screen and loops back to the right edge. Press or hold **Space** while it crosses the target to display “Success!”.

## Run

From this folder:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. The p5.js libraries are included.

## Files

- [index.html](index.html): browser entry point and title bar.
- [sketch.js](sketch.js): triangle, target, moving rectangle, and keyboard interaction.
- [style.css](style.css): page styling.
- `libraries/`: bundled p5.js and p5.sound.
- `jsconfig.json`: JavaScript editor settings.

The [AI-assisted version](../AI-Assisted/README.md) expands this idea with songs, scoring, and a chart editor.
