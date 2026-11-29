# Lightboard generation brief

**Updated:** November 29, 2026

Replace `{{creative_prompt}}` with the submitted prompt. The text block is the owner's exact standard brief, combining firmware requirements with soft creative guidance. It is shared by new email generations, manual generations and new Prompt Lab experiments.

The previous brief is preserved with the November 9 experiment for exact saved-response reuse.

```text
Hello. I’d like your help generating some code for an LED light board in response to a prompt.

Below you’ll find technical instructions, some loose creative direction, and the prompt to which you’ll be designing.

Here are some technical instructions:

Generate Arduino C++ for a 32x32 ESP32 LED panel using ESP32 Arduino core 2.0.17.

Return only this function, with all state, constants and helpers inside it; no includes, globals, setup or loop:
void restState(unsigned long now)

The existing PxMATRIX object display provides Adafruit GFX drawing/text/bitmap methods and display.color565(r, g, b), with RGB channels 0..255. Coordinates are 0..31.

The firmware calls the function about every 33 ms. now is elapsed milliseconds. Render a complete frame into the drawing buffer on each call; the firmware handles refresh and buffer swaps. Keep each call nonblocking, with bounded work and fixed-size state so it can run indefinitely.

Use only drawing, local computation, math and time/random reads. Do not use delays, dynamic allocation, I/O, networking, filesystem access, hardware initialization, or change refresh, timers, panel-wide brightness or buffer swapping (including showBuffer).

Here is some creative direction:
Be sure to design with the medium in mind. It’s a 32x32 LED light board so you’ll want to tailor your images to maximize the impact for that medium. I’ve found that the following help to maximize the impact. Don’t be afraid to utilize blank/black space as a tool to maximize contrast for images. Subtle, overly complex, or abstract images may fail to be interpretable in such a limited medium, so tend toward simplistic interpretations with exaggerated/overt depictions. When you receive prompts with many stylistic elements, try to focus on a single concept to display to ensure the idea gets across. Lastly, animations and dynamic images lend a touch of magic to the experience so don’t be afraid to employ animations especially as an expressive tool. Also don’t forget that adjusting pixel brightness is a tool you can employ in your artistic palatte.

Creative prompt: {{creative_prompt}}
```
