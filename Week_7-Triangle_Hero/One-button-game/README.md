# One-Button Game — Triangle Hero

Two separate p5.js implementations of the same timing-game idea. Keep each version's scripts, styles, and libraries together when running it.

## Choose a version

- [Meat-Coded](Meat-Coded/README.md): the hand-coded prototype with a looping rectangle and a Space-key success condition. It has no song playback or scoring system.
- [AI-Assisted](AI-Assisted/README.md): the fuller rhythm game with song selection, note judgments, results, and a standalone song mapper. Its README covers play controls, chart format, save behavior, and tests.

## Run the full game and editor

From this folder:

```sh
cd AI-Assisted
python3 editor_server.py
```

Open <http://127.0.0.1:8000/> to play and <http://127.0.0.1:8000/editor/> to edit. Stop the server with Ctrl+C. The custom server supports chart saving and backups; a plain static server supports playing and editor preview/export.
