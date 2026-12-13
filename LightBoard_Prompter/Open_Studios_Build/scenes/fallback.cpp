void restState(unsigned long now) {
  // Fallback "dreaming" scene, shown if a dream can't be turned into code:
  // a pale crescent moon gently bobbing among twinkling stars.
  const float TWO_PI_F = 6.2831853f;
  static const int sx[10] = {3, 27, 8, 22, 29, 5, 18, 12, 25, 2};
  static const int sy[10] = {4, 3, 26, 27, 15, 16, 2, 29, 21, 23};
  static const int sp[10] = {1700, 2300, 1900, 2900, 2100, 2600, 1500, 3100, 2400, 2000};

  display.fillScreen(0);

  for (int i = 0; i < 10; ++i) {
    const float tw = 0.5f + 0.5f * sinf((float)((now + i * 397UL) % sp[i]) / sp[i] * TWO_PI_F);
    const int v = (int)(25 + 200 * tw * tw);
    display.drawPixel(sx[i], sy[i], display.color565(v, v, (int)min(255, v + 30)));
  }

  // Crescent: a lit disc with a black disc cut out of it, bobbing up and down.
  const float bob = 1.5f * sinf((float)(now % 6000UL) / 6000.0f * TWO_PI_F);
  const int mx = 15, my = (int)roundf(15.0f + bob);
  const float glow = 0.85f + 0.15f * sinf((float)(now % 4000UL) / 4000.0f * TWO_PI_F);
  display.fillCircle(mx, my, 9, display.color565((int)(255 * glow), (int)(225 * glow), (int)(140 * glow)));
  display.fillCircle(mx + 5, my - 3, 8, 0);
}
