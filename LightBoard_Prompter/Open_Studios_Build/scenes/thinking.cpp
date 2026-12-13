void restState(unsigned long now) {
  // "Thinking": a ring of 12 dots with a soft violet comet spinning around it,
  // and a slow breathing glow in the middle. Reads clearly as "working on it".
  const float TWO_PI_F = 6.2831853f;
  const int DOTS = 12;
  const float cx = 15.5f, cy = 15.5f, radius = 10.0f;
  const float head = (float)(now % 1400UL) / 1400.0f * DOTS;  // one lap per 1.4 s
  const float breath = 0.5f + 0.5f * sinf((float)(now % 3000UL) / 3000.0f * TWO_PI_F);

  display.fillScreen(0);

  // Breathing center.
  const int core = (int)(30 + 60 * breath);
  display.fillCircle(15, 15, 2, display.color565(core / 2, core / 4, core));
  display.fillCircle(16, 16, 2, display.color565(core / 2, core / 4, core));

  for (int i = 0; i < DOTS; ++i) {
    float behind = head - (float)i;
    while (behind < 0.0f) behind += DOTS;  // bounded: at most one wrap
    // Bright at the comet head, fading along its tail, dim floor for the rest of the ring.
    float level = behind < 6.0f ? 1.0f - behind / 6.0f : 0.0f;
    level = 0.08f + 0.92f * level * level;
    const float angle = (float)i / DOTS * TWO_PI_F - 1.5707963f;
    const int x = (int)roundf(cx + radius * cosf(angle));
    const int y = (int)roundf(cy + radius * sinf(angle));
    const uint16_t color = display.color565((int)(170 * level), (int)(90 * level), (int)(255 * level));
    display.fillRect(x - 1, y - 1, 2, 2, color);
  }
}
