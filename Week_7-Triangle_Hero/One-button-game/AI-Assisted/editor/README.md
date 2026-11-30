# Triangle Hero — Song Mapper

A separate browser interface for recording, inspecting, and editing note timestamps. It reads the game's song catalog and charts from the parent `Songs` folder.

## Run

From the parent **AI-Assisted** folder:

```sh
python3 editor_server.py
```

Open <http://127.0.0.1:8000/editor/>. The game runs at <http://127.0.0.1:8000/>. Stop the server with Ctrl+C.

The custom server enables direct chart saves, backups, and stale-save rejection. With a plain static server, the mapper supports editing, preview, and JSON export; saving directly to the game needs `editor_server.py`.

## Files

- [index.html](index.html): song selector, waveform/timeline, playback, recording, adjustment, and save controls.
- [model.js](model.js): chart state and editing logic.
- [editor.js](editor.js): browser/audio interaction, waveform rendering, playback, and saving.
- [editor.css](editor.css): editor layout and styling.

See the [full game README](../README.md#separate-song-mapper) for the editing workflow and keyboard shortcuts. Drafts belong to the current tab: save or export before refreshing or closing. Switching songs preserves that tab's separate song drafts, but does not save them to disk.
