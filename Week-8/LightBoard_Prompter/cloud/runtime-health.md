# Functional boot validation

The November 29 technical-only Hydrogen experiment exposed a runtime gate that
rejected a working, slower scene: the unmodified generated function rendered about
8.5 frames/second with a measured maximum gap of 118 ms, free heap of 214,280 bytes,
worker/refresh stack headroom of 18,736/3,452 bytes and continuing matrix refresh.
The old requirement of 600 completed frames within the 60-second boot-validation
window forced a rollback. The generated drawing code compiled and did not crash.

Boot validation now checks rendering liveness: at least 30 completed frames, a
maximum observed gap of 1,000 ms, and a last completed frame no older than 1,000 ms.
The 30-second observation window and 60-second pending-image rollback deadline
remain. Flash layout, minimum free heap (40,000 bytes), worker stack (1,024 bytes),
refresh stack (512 bytes) and refresh activity (10,000 cycles) checks remain.
The thresholds check that rendering continues and returns control; they do not
require the artwork to animate at a preferred rate or use any visual style.

Tests exercise the measured slower scene, an active boundary case, absent frames,
long gaps and a renderer that stopped after drawing many frames. Failed boots emit
compact functional metrics before requesting rollback.

The runtime change creates a new sealed foundation. Activation requires one native
Arduino IDE bootstrap with the existing board profile and erase-all disabled,
followed by the saved-response cloud workflow. The migration accepts only the
exact preserved manifest from run 46300467120 and verifies immutable readback;
old releases remain history rather than compatible recovery candidates. This
rebuild reuses the exact checksummed Gemini response without a model call or
changes to its drawing function. Prompt Lab's wrapper is accepted only when its
hash and complete submitted text match the current standing instructions.
