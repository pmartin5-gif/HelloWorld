# Let Words Flock

An interactive p5.js poem. Each visible letter has a home position in the text and can join a moving flock when the pointer approaches.

## Open and interact

Open [index.html](index.html) directly in a browser. The folder bundles p5.js and needs no package installation or build.

- Move the pointer near letters to make them take flight.
- Move the pointer outside the canvas to release the flock. It continues flying briefly, then gradually returns to the paragraph.
- Resize the window to reflow the text and update the letters' home positions. Small screens can scroll because the canvas has a minimum width of 800 pixels.

## Versions

| File | Role |
| --- | --- |
| [index.html](index.html) | Loads p5.js and **`let_words_flock_v2.js`** |
| [let_words_flock_v2.js](let_words_flock_v2.js) | Current version, with text attributed to Emily Schulten and responsive paragraph layout |
| [let_words_flock.js](let_words_flock.js) | Earlier flocking/layout implementation, with the same Emily Schulten text |
| `p5.min.js` | Bundled p5.js runtime |

Edit `PARAGRAPH` near the top of the active script to change the text; `/` characters display literally. Both scripts retain an older accessibility description naming Mary Oliver's *Wild Geese*, while their visible `PARAGRAPH` text is attributed to Emily Schulten. Nearby constants control type size, line spacing, pointer range, flight duration, and the transition home. The implementation uses separation, alignment, cohesion, a shared wandering direction, and edge steering.

The source retains credits to the p5.js flocking example, Daniel Shiffman, Craig Reynolds, Darren Kessner, and p5.js contributors, including the example's CC BY-NC-SA 4.0 notice. Poem attribution remains separate from those code credits. See the [parent reflection](../README.md) for the project's starting point.
