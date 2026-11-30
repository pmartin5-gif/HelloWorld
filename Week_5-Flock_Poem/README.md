# Week 5 — Flock Poem

Studies in p5.js classes, flocking, and emergent motion. The work starts with bird-like triangles, then applies flocking behavior to letters in a poem.

## Explore

| Entry point | What it does |
| --- | --- |
| [Flock/let_flock.js](Flock/let_flock.js) | A 500-bird murmuration with separation, alignment, cohesion, a pull toward the center, and pointer avoidance |
| [Flock/Flock.words/index.html](Flock/Flock.words/index.html) | The self-contained browser page for the current interactive poem |
| [Flock README](Flock/README.md) | Original reflection, source credits, and the original p5 editor link |

To see the poem locally, open `Flock/Flock.words/index.html` in a browser. Its p5 library is bundled. Move the pointer over the text to disturb nearby letters, then move it outside the canvas to let them flock and gradually return to their original positions.

The earlier triangle sketch is a source file without its own HTML launcher. Use the p5 editor linked in the [original notes](Flock/README.md), or load `let_flock.js` in a p5 sketch.
