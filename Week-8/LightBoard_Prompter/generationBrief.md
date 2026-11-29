# Lightboard generation brief

**Updated:** November 29, 2026

Replace `{{creative_prompt}}` with the submitted prompt. The text block contains only the firmware interface and runtime requirements. Artistic interpretation belongs to the submitted prompt and Gemini.

The previous brief is preserved with the November 9 experiment for exact saved-response reuse.

```text
Generate Arduino C++ for a 32x32 ESP32 LED panel using ESP32 Arduino core 2.0.17.

Return only this function, with all state, constants and helpers inside it; no includes, globals, setup or loop:
void restState(unsigned long now)

The existing PxMATRIX object display provides Adafruit GFX drawing/text/bitmap methods and display.color565(r, g, b), with RGB channels 0..255. Coordinates are 0..31.

The firmware calls the function about every 33 ms. now is elapsed milliseconds. Render a complete frame into the drawing buffer on each call; the firmware handles refresh and buffer swaps. Keep each call nonblocking, with bounded work and fixed-size state so it can run indefinitely.

Use only drawing, local computation, math and time/random reads. Do not use delays, dynamic allocation, I/O, networking, filesystem access, hardware initialization, or change refresh, timers, panel-wide brightness or buffer swapping (including showBuffer).

Creative prompt: {{creative_prompt}}
```
