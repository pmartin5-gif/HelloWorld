# Let Words Flock

An interactive p5.js poem in which each letter has a place in the paragraph and can take flight as part of a flock. The visible text is attributed to Emily Schulten.

## Run and interact

Open [index.html](index.html) in a browser. The p5.js library is bundled, so no installation or build is required.

Move the pointer over the text to disturb nearby letters. Move it outside the canvas to let the flock continue flying briefly and then return to the paragraph. Resizing the window reflows the text; smaller screens can scroll.

## Files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Loads p5.js and the current poem sketch |
| [let_words_flock_v2.js](let_words_flock_v2.js) | Current flocking and responsive text layout |
| [let_words_flock.js](let_words_flock.js) | Earlier implementation using the same poem text |
| `p5.min.js` | Bundled p5.js runtime |

Change `PARAGRAPH` in the active script to use different text. Nearby constants control typography, pointer range, and flight timing.

The source retains the p5.js flocking example's credits and CC BY-NC-SA 4.0 notice. See the [parent project](../README.md) for the code's origins and the author's reflection.
