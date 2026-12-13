#!/usr/bin/env python3
"""Dream transcript -> restState() via Claude Code in headless mode (`claude -p`).

Uses the existing Claude Code login on this laptop; no API key.
Usage: python3 generate.py "I dreamed about a whale flying over my school"
"""
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

import validate

HERE = Path(__file__).resolve().parent
CONFIG = json.loads((HERE / "config.json").read_text())
SYSTEM = ("You write compact, correct Arduino C++ animations for a 32x32 LED panel. "
          "Follow the user's technical contract exactly and reply with one cpp code block.")


def brief_text():
    doc = (HERE / "brief.md").read_text()
    # The block itself mentions ```cpp, so take everything up to the LAST closing fence.
    if doc.count("```text\n") != 1:
        raise ValueError("brief.md must hold exactly one ```text block")
    block = doc.split("```text\n", 1)[1].rsplit("\n```", 1)[0]
    if block.count("{{dream_transcript}}") != 1:
        raise ValueError("brief.md text block must contain {{dream_transcript}} once")
    return block.strip()


def ask_claude(prompt):
    """One headless request with no tools, MCP servers, settings or saved session."""
    cmd = [CONFIG["claude_cli"], "-p", "--output-format", "json",
           "--model", CONFIG["claude_model"], "--system-prompt", SYSTEM,
           "--tools", "", "--strict-mcp-config", "--setting-sources", "",
           "--no-session-persistence"]
    started = time.monotonic()
    # Run from an empty folder so no CLAUDE.md or project files are pulled in.
    with tempfile.TemporaryDirectory() as empty:
        p = subprocess.run(cmd, input=prompt, capture_output=True, text=True,
                           timeout=CONFIG["claude_timeout_s"], cwd=empty,
                           env={**os.environ, "NO_COLOR": "1"})
    seconds = round(time.monotonic() - started, 1)
    try:
        out = json.loads(p.stdout)
    except json.JSONDecodeError:
        raise RuntimeError(f"claude exited {p.returncode}: {(p.stderr or p.stdout)[-800:]}")
    if out.get("is_error") or p.returncode != 0:
        raise RuntimeError(f"claude error: {str(out.get('result'))[:800]}")
    return out["result"], seconds


def generate(transcript):
    """Returns (function_source, attempts). attempts records each request for the session log."""
    if not transcript.strip():
        raise ValueError("empty transcript")
    attempts = []
    reply, seconds = ask_claude(brief_text().replace("{{dream_transcript}}", transcript.strip()))
    attempts.append({"kind": "generate", "seconds": seconds, "reply": reply})
    try:
        function = validate.extract(reply)
        attempts[-1]["valid"] = True
        return function, attempts
    except ValueError as error:
        attempts[-1]["valid"] = False
        attempts[-1]["error"] = str(error)
        function, more = repair(reply, f"Safety check rejected it: {error}")
        return function, attempts + more


def repair(previous, problem):
    """One repair round: send the code and the problem back. Raises if still invalid."""
    prompt = (brief_text().split("Creative direction:")[0].strip() +
              f"\n\nThis restState() was written for that contract but has a problem.\n"
              f"Problem:\n{problem}\n\nCode:\n{previous}\n\n"
              "Fix the problem while keeping the same picture and animation. "
              "Reply with the complete corrected function in a single ```cpp code block and nothing else.")
    reply, seconds = ask_claude(prompt)
    record = {"kind": "repair", "seconds": seconds, "reply": reply, "problem": problem[:2000]}
    try:
        function = validate.extract(reply)
        record["valid"] = True
        return function, [record]
    except ValueError as error:
        record["valid"] = False
        record["error"] = str(error)
        raise ValueError(f"repair still invalid: {error}") from None


if __name__ == "__main__":
    text = " ".join(sys.argv[1:]) or sys.stdin.read()
    function, attempts = generate(text)
    for a in attempts:
        print(f"# {a['kind']}: {a['seconds']} s, valid={a['valid']}", file=sys.stderr)
    print(function)
