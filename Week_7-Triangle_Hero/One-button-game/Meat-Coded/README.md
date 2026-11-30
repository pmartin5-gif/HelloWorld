# Triangle Hero — Hand-Coded Prototype

An early p5.js timing experiment on an 800 × 800 canvas. A white rectangle moves from right to left and loops back to the right edge. Press or hold **Space** while its x position is between 375 and 425 to show “Success!”.

## Run

From this folder:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. The p5.js libraries are included under `libraries/`.

## Files and current behavior

- [index.html](index.html): page wrapper, title bar, and script loading.
- [sketch.js](sketch.js): triangle, target, moving rectangle, keyboard condition, and debug coordinates.
- [style.css](style.css): page styling.
- `libraries/`: bundled p5.js and p5.sound.
- `jsconfig.json`: JavaScript editor settings.

This version has no chart, music playback, hit count, or results screen. The source includes hover/click color-change scaffolding, but `isOverRectangle` is never assigned, so that interaction is unfinished. The success text is drawn only while the Space-key and position conditions are true.

The [AI-assisted version](../AI-Assisted/README.md) develops this idea into a song-based game.
