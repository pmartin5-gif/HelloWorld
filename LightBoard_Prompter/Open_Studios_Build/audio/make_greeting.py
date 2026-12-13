#!/usr/bin/env python3
"""Render the Open Studios phone greeting: intercept tones, Samantha, beep.

Output: greeting.wav next to this script (8 kHz, 16-bit mono, telephone band).
Usage:  python3 make_greeting.py
"""
import math
import random
import struct
import subprocess
import tempfile
import wave
from pathlib import Path

SR = 8000
VOICE = "Samantha"
RATE = 145  # words per minute; slow, announcer-like
SCRIPT = ("Good morning. [[slnc 350]] Tell me your dreams. [[slnc 250]] "
          "I will turn them into a picture.")
OUT = Path(__file__).with_name("greeting.wav")


def tts(text):
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / "line.wav"
        subprocess.run(["say", "-v", VOICE, "-r", str(RATE), "-o", str(path),
                        "--data-format=LEI16@8000", text], check=True)
        with wave.open(str(path)) as w:
            data = w.readframes(w.getnframes())
    return [x / 32768 for x in struct.unpack(f"<{len(data) // 2}h", data)]


def tone(freq, ms, amp=0.35):
    n = int(SR * ms / 1000)
    ramp = int(SR * 0.008)
    return [amp * math.sin(2 * math.pi * freq * i / SR) * min(1, i / ramp, (n - i) / ramp)
            for i in range(n)]


def silence(ms):
    return [0.0] * int(SR * ms / 1000)


def phone_line(x, hiss=0.003):
    """300 Hz high-pass, light soft clip and faint hiss: a recorded-announcement feel."""
    out, a, px, py = [], math.exp(-2 * math.pi * 300 / SR), 0.0, 0.0
    rng = random.Random(7)  # fixed seed: identical output on every render
    for s in x:
        py = a * (py + s - px)
        px = s
        out.append(math.tanh(1.6 * py) / math.tanh(1.6) + rng.gauss(0, hiss))
    return out


# Standard North American special information tones, then a 1 kHz record beep.
SIT = tone(913.8, 274) + tone(1370.6, 274) + tone(1776.7, 380)
BEEP = tone(1000, 500, 0.4)

samples = silence(300) + SIT + silence(300) + phone_line(tts(SCRIPT)) + silence(450) + BEEP
with wave.open(str(OUT), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, s)) * 32000)) for s in samples))
print(f"wrote {OUT}")
