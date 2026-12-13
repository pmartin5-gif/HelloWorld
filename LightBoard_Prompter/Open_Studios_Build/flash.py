#!/usr/bin/env python3
"""Wrap a restState() function in the USB player sketch, compile it, upload it.

Usage:
  python3 flash.py scenes/stones.cpp            # compile + upload
  python3 flash.py scenes/stones.cpp --compile-only
"""
import argparse
import hashlib
import json
import re
import subprocess
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONFIG = json.loads((HERE / "config.json").read_text())
CLI = CONFIG["arduino_cli"]
FQBN_BASE = ("esp32:esp32:esp32:CPUFreq=240,FlashFreq=80,FlashMode=qio,FlashSize=4M,"
             "PartitionScheme=default,DebugLevel=none,PSRAM=disabled,LoopCore=1,"
             "EventsCore=1,EraseFlash=none,JTAGAdapter=default")
SKETCH_DIR = HERE / ".build" / "sketch" / "player"
BUILD_DIR = HERE / ".build" / "cache"  # reused so the ESP32 core compiles only once


class FlashError(Exception):
    def __init__(self, stage, message, log=""):
        super().__init__(f"{stage}: {message}")
        self.stage, self.log = stage, log


def fqbn(upload_speed):
    return f"{FQBN_BASE},UploadSpeed={upload_speed}"


def write_sketch(code, scene_id):
    template = (HERE / "player" / "player.ino.template").read_text()
    assert template.count("/*{{RESTSTATE}}*/") == 1 and template.count("/*{{SCENE_ID}}*/") == 1
    if not re.fullmatch(r"[A-Za-z0-9_.-]{1,64}", scene_id):
        raise ValueError("scene id must be short and plain")
    SKETCH_DIR.mkdir(parents=True, exist_ok=True)
    (SKETCH_DIR / "player.ino").write_text(
        template.replace("/*{{SCENE_ID}}*/", scene_id).replace("/*{{RESTSTATE}}*/", code.strip()))


def run(cmd, timeout):
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    return p.returncode, p.stdout + p.stderr


def compile_sketch():
    BUILD_DIR.mkdir(parents=True, exist_ok=True)
    started = time.monotonic()
    code, log = run([CLI, "compile", "--fqbn", fqbn(CONFIG["upload_speeds"][0]),
                     "--build-path", str(BUILD_DIR), "--warnings", "default",
                     str(SKETCH_DIR)], timeout=600)
    if code != 0:
        raise FlashError("compile", "compiler reported errors", log)
    return round(time.monotonic() - started, 1), log


def compiler_errors(log, limit=4000):
    """Just the error lines that mention the sketch, for feeding back to the model."""
    lines = [l for l in log.splitlines() if "player.ino" in l or "error" in l.lower()]
    return "\n".join(lines)[:limit]


def upload(build_dir=BUILD_DIR):
    port = CONFIG["serial_port"]
    last = ""
    for speed in CONFIG["upload_speeds"]:  # fast first; this USB adapter sometimes needs slow
        started = time.monotonic()
        code, log = run([CLI, "upload", "-p", port, "--fqbn", fqbn(speed),
                         "--input-dir", str(build_dir), str(SKETCH_DIR)], timeout=600)
        if code == 0:
            return round(time.monotonic() - started, 1), speed, log
        last = log
    raise FlashError("upload", f"upload failed at every speed on {port}", last)


def confirm_scene(scene_id, wait=15.0):
    """Read the board's serial beacon to confirm the new scene is running."""
    import termios, os, select
    port = CONFIG["serial_port"]
    fd = os.open(port, os.O_RDONLY | os.O_NOCTTY | os.O_NONBLOCK)
    try:
        attrs = termios.tcgetattr(fd)
        attrs[4] = attrs[5] = termios.B115200
        attrs[2] |= termios.CLOCAL | termios.CREAD
        attrs[3] = 0  # raw
        termios.tcsetattr(fd, termios.TCSANOW, attrs)
        buf, deadline = b"", time.monotonic() + wait
        while time.monotonic() < deadline:
            if select.select([fd], [], [], 0.25)[0]:
                buf += os.read(fd, 4096)
                if f"scene={scene_id}".encode() in buf or f"LB_SCENE {scene_id}\r".encode() in buf:
                    return True
        return False
    finally:
        os.close(fd)


def flash_prebuilt(scene_path):
    """Upload a fixed scene (thinking/fallback) from a build saved the first time.
    Rebuilt automatically if the scene source changes. Skips ~17 s of compiling."""
    import shutil
    scene_path = Path(scene_path)
    code = scene_path.read_text()
    template = (HERE / "player" / "player.ino.template").read_text()
    tag = hashlib.sha256((template + code).encode()).hexdigest()[:12]  # rebuild if either changes
    saved = HERE / ".build" / "prebuilt" / f"{scene_path.stem}-{tag}"
    if not (saved / "player.ino.bin").exists():
        write_sketch(code, scene_path.stem)
        compile_sketch()
        saved.mkdir(parents=True, exist_ok=True)
        for f in BUILD_DIR.glob("player.ino.*"):
            if f.is_file():
                shutil.copy2(f, saved / f.name)
    seconds, speed, _ = upload(saved)
    return {"scene_id": scene_path.stem, "upload_s": seconds, "upload_speed": speed,
            "confirmed": confirm_scene(scene_path.stem)}


def flash(code, scene_id, compile_only=False):
    write_sketch(code, scene_id)
    result = {"scene_id": scene_id,
              "source_sha256": hashlib.sha256(code.encode()).hexdigest()}
    result["compile_s"], _ = compile_sketch()
    if compile_only:
        return result
    result["upload_s"], result["upload_speed"], _ = upload()
    result["confirmed"] = confirm_scene(scene_id)
    return result


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("scene")
    ap.add_argument("--compile-only", action="store_true")
    ap.add_argument("--id")
    a = ap.parse_args()
    path = Path(a.scene)
    try:
        print(json.dumps(flash(path.read_text(), a.id or path.stem, a.compile_only), indent=2))
    except FlashError as e:
        print(e, file=sys.stderr)
        print(e.log[-4000:], file=sys.stderr)
        sys.exit(1)
