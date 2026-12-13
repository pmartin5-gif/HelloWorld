#!/usr/bin/env python3
"""Phone audio -> text, with a speech-vs-background-noise check.

transcribe(wav) returns "" when there is no clear, direct speech, so nothing gets generated.
Usage: python3 transcribe.py recording.wav
"""
import array
import json
import math
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONFIG = json.loads((HERE / "config.json").read_text())
WHISPER = CONFIG["whisper_cli"]
MODEL = HERE / "models" / "ggml-large-v3-turbo-q5_0.bin"

# Speech gate. The handset mic sits at the caller's mouth, so direct speech is far
# louder than the room. A 20 ms frame counts as speech when it is SPEECH_OVER_FLOOR_DB
# above the noise floor AND above an absolute minimum. Tune these with test calls.
FRAME_MS = 20
SPEECH_OVER_FLOOR_DB = 12.0
MIN_SPEECH_DBFS = -45.0
MIN_SPEECH_SECONDS = 1.0
MIN_WORDS = 3

# Things Whisper is known to "hear" in silence or noise.
HALLUCINATIONS = [
    "thank you for watching", "thanks for watching", "thank you so much for watching",
    "please subscribe", "subtitles by", "subtitled by", "transcribed by", "amara.org",
    "see you next time", "bye bye", "thank you.",
]


def read_pcm(path):
    with wave.open(str(path)) as w:
        if w.getsampwidth() != 2 or w.getnchannels() != 1:
            raise ValueError("expected 16-bit mono WAV")
        rate = w.getframerate()
        samples = array.array("h", w.readframes(w.getnframes()))
    if sys.byteorder != "little":
        samples.byteswap()
    return samples, rate


def speech_check(samples, rate, noise_floor_dbfs=None):
    """Returns (ok, stats). noise_floor_dbfs can come from the greeting period of the call."""
    n = max(1, rate * FRAME_MS // 1000)
    levels = []
    for i in range(0, len(samples) - n + 1, n):
        frame = samples[i:i + n]
        rms = math.sqrt(sum(s * s for s in frame) / n) / 32768.0
        levels.append(20 * math.log10(max(rms, 1e-7)))
    if not levels:
        return False, {"speech_s": 0.0}
    if noise_floor_dbfs is None:  # quietest 15% of frames approximates the room
        noise_floor_dbfs = sorted(levels)[int(len(levels) * 0.15)]
    threshold = max(noise_floor_dbfs + SPEECH_OVER_FLOOR_DB, MIN_SPEECH_DBFS)
    speech_s = sum(1 for l in levels if l >= threshold) * FRAME_MS / 1000
    stats = {"duration_s": round(len(samples) / rate, 1), "noise_floor_dbfs": round(noise_floor_dbfs, 1),
             "threshold_dbfs": round(threshold, 1), "speech_s": round(speech_s, 1)}
    return speech_s >= MIN_SPEECH_SECONDS, stats


def to_16k(samples, rate):
    """Linear-interpolation resample to the 16 kHz Whisper expects."""
    if rate == 16000:
        return samples
    out = array.array("h")
    step = rate / 16000
    last = len(samples) - 1
    pos = 0.0
    while pos <= last:
        i = int(pos)
        frac = pos - i
        nxt = samples[i + 1] if i < last else samples[i]
        out.append(int(samples[i] + (nxt - samples[i]) * frac))
        pos += step
    return out


def clean(text):
    text = re.sub(r"\[[^\]]*\]|\([^)]*\)", " ", text)   # [BLANK_AUDIO], (music), ...
    text = re.sub(r"\s+", " ", text).strip()
    lowered = text.lower()
    for phrase in HALLUCINATIONS:
        if lowered.strip(" .!") == phrase.strip(" .!"):
            return ""
    return text


def run_whisper(samples16):
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "in.wav"
        with wave.open(str(wav), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(16000)
            w.writeframes(samples16.tobytes())
        p = subprocess.run([WHISPER, "-m", str(MODEL), "-f", str(wav), "-l", "en",
                            "-nt", "-np", "-otxt", "-of", str(Path(tmp) / "out")],
                           capture_output=True, text=True, timeout=600)
        if p.returncode != 0:
            raise RuntimeError(f"whisper failed: {p.stderr[-500:]}")
        return (Path(tmp) / "out.txt").read_text()


def transcribe(wav_path, noise_floor_dbfs=None, stats_out=None):
    samples, rate = read_pcm(wav_path)
    ok, stats = speech_check(samples, rate, noise_floor_dbfs)
    if stats_out is not None:
        stats_out.update(stats)
    if not ok:
        return ""
    text = clean(run_whisper(to_16k(samples, rate)))
    if stats_out is not None:
        stats_out["words"] = len(text.split())
    return text if len(text.split()) >= MIN_WORDS else ""


if __name__ == "__main__":
    stats = {}
    text = transcribe(sys.argv[1], stats_out=stats)
    print(json.dumps(stats))
    print(text or "(no clear speech: nothing would be generated)")
