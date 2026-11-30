# Triangle Hero

A one-button rhythm game with a pixel-art display. Choose a song and strike notes as they cross the target. The game tracks hits and misses, then shows the results. A separate song mapper lets you record and edit note charts.

## Play

Requires a browser and a local HTTP server. From this folder:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. The p5.js library and audio clips are included.

- **Space** opens the menu, confirms a song, strikes notes, resumes, or replays.
- **Arrow keys** choose Easy, Medium, or Hard.
- **Escape** returns to Start.
- Switching away pauses the round; press Space to resume when you return.

Easy uses Happy Birthday, Medium uses Pink Panther, and Hard uses Bleeding The Weak. An empty chart must be mapped before its song can be played.

## Separate song mapper

To run the game and enable direct chart saving, use this server instead:

```sh
python3 editor_server.py
```

Play at <http://127.0.0.1:8000/> and edit at <http://127.0.0.1:8000/editor/>. Choose a song, record taps, adjust timestamps, then save or export the chart. See [USAGE.md](USAGE.md#separate-song-mapper) for the full editing workflow.

## Files and folders

| Location | Contents |
| --- | --- |
| `index.html`, `style.css` | Game page and styling |
| `sketch.js`, `level.js` | Rendering, controls, timing, and scoring |
| [Songs](Songs/README.md) | Audio clips, note charts, and the song catalog |
| [editor](editor/README.md) | Browser-based song mapper |
| `editor_server.py` | Local server with chart-saving support |
| [tools](tools/README.md) | Audio analysis script for proposing note times |
| `libraries/` | Bundled p5.js and p5.sound |
| `tests/` | Game, editor, and server checks |

## Chart and timing

Charts store note times in song seconds. The audio clock drives movement and judgments; each note needs a separate press. Edit charts with the mapper, then start a new round to load the saved changes.

Detailed timing rules, keyboard shortcuts, and test commands are in [USAGE.md](USAGE.md).
