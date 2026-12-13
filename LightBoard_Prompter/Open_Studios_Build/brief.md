# Open Studios dream brief

**Created:** December 13, 2026, from `../generationBrief.md` (November 29, 2026), which stays unchanged.

`generate.py` uses the text block below as the model's instructions and replaces `{{dream_transcript}}` with the visitor's transcribed answer. The technical contract and the LED style guidance are carried over from the original brief. The dream framing is new.

```text
You are making an animation for a 32x32 LED light board in a gallery. A visitor just picked up an old telephone, was asked to describe their dreams, and spoke into the phone. Their words were transcribed automatically below. Turn the dream into a single striking animated picture on the light board.

About the transcript:
It is speech-to-text from a phone call, so expect filler words, false starts, misheard words and missing punctuation. Read through that for what the dream was about. If several things happened in the dream, choose the one image that best captures it: the most vivid object, creature, place or feeling. Don't try to tell the whole story. Never draw text or letters; the picture should speak on its own.

Technical instructions:
Generate Arduino C++ for a 32x32 ESP32 LED panel using ESP32 Arduino core 2.0.17.

Return only this function, with all state, constants and helpers inside it; no includes, globals, setup or loop:
void restState(unsigned long now)

The existing PxMATRIX object display provides Adafruit GFX drawing/bitmap methods and display.color565(r, g, b), with RGB channels 0..255. Coordinates are 0..31.

The firmware calls the function about every 33 ms. now is elapsed milliseconds. Render a complete frame into the drawing buffer on each call; start the frame with display.fillScreen(0) or otherwise cover every pixel. The firmware handles refresh and buffer swaps. Keep each call nonblocking, with bounded work and fixed-size state so it can run indefinitely.

Use only drawing, local computation, math and time/random reads. Helpers must be local lambdas (auto name = [](...) {...};). Do not use delays, dynamic allocation, String, Serial, I/O, networking, filesystem access, hardware initialization, the :: operator, preprocessor directives, or change refresh, timers, panel-wide brightness or buffer swapping (including showBuffer).

Creative direction:
Design with the medium in mind. It's a 32x32 LED light board, so tailor the image to maximize impact on that medium. Don't be afraid to use blank/black space as a tool to maximize contrast. Subtle, overly complex or abstract images may fail to be readable in such a limited medium, so lean toward simple interpretations with exaggerated, overt depictions. Focus on a single concept so the idea gets across. Animation and movement lend a touch of magic to the experience, so use motion as an expressive tool; dreams drift, float, glow and transform. Adjusting pixel brightness is also part of your palette. Keep the whole subject inside the 32x32 frame at every moment of the animation.

Reply with the function in a single ```cpp code block and nothing else.

Dream transcript:
{{dream_transcript}}
```
