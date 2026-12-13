#!/usr/bin/env python3
"""Open Studios control page + session runner.

Start:  python3 service.py      then open http://127.0.0.1:8765
One session at a time: ring -> greeting -> listen until hang-up -> thinking scene ->
transcribe (audio deleted) -> Claude -> check -> compile -> upload -> show dream.
"""
import json
import threading
import time
import traceback
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import flash
import generate

HERE = Path(__file__).resolve().parent
SESSIONS = HERE / "sessions"
LAST_DREAM = SESSIONS / "last_dream.cpp"
PORT = 8765

try:  # phone (Phase 4) and transcription (Phase 2) are optional until installed
    import phone
except ImportError:
    phone = None
try:
    import transcribe
except ImportError:
    transcribe = None


class Session:
    def __init__(self, kind):
        self.id = datetime.now().strftime("%Y%m%d-%H%M%S")
        self.kind = kind
        self.dir = SESSIONS / self.id
        self.dir.mkdir(parents=True, exist_ok=True)
        self.steps = []          # [{name, status, seconds, detail}]
        self.transcript = ""
        self.code = ""
        self.outcome = "running"
        self.started = time.monotonic()
        self.end_call = threading.Event()

    def step(self, name, detail=""):
        self.steps.append({"name": name, "status": "running", "detail": detail,
                           "t0": time.monotonic(), "seconds": None})
        self.save()
        return self.steps[-1]

    def done(self, step, status="done", detail=None):
        step["status"] = status
        step["seconds"] = round(time.monotonic() - step["t0"], 1)
        if detail is not None:
            step["detail"] = detail
        self.save()

    def public(self):
        return {"id": self.id, "kind": self.kind, "outcome": self.outcome,
                "transcript": self.transcript, "code": self.code,
                "elapsed": round(time.monotonic() - self.started, 1),
                "steps": [{k: v for k, v in s.items() if k != "t0"} for s in self.steps]}

    def save(self):
        (self.dir / "session.json").write_text(json.dumps(self.public(), indent=2))


STATE = {"session": None, "busy": False}
LOCK = threading.Lock()


def show_dream(s, function):
    """Compile + upload, with one compiler-error repair round. Returns True if shown."""
    for attempt in (1, 2):
        st = s.step("compile + upload" if attempt == 1 else "compile + upload (repaired)")
        try:
            result = flash.flash(function, f"dream-{s.id}")
            s.done(st, detail=f"compile {result['compile_s']} s, upload {result['upload_s']} s, "
                              f"board confirmed: {result['confirmed']}")
            s.code = function
            (s.dir / "dream.cpp").write_text(function)
            LAST_DREAM.write_text(function)
            return True
        except flash.FlashError as e:
            s.done(st, "failed", f"{e.stage} failed")
            (s.dir / f"{e.stage}-error-{attempt}.log").write_text(e.log)
            if e.stage != "compile" or attempt == 2:
                return False
            st = s.step("repair with Claude", "sending compiler errors back")
            try:
                function, records = generate.repair(function, "Compiler errors:\n" + flash.compiler_errors(e.log))
                s.done(st, detail=f"{records[-1]['seconds']} s")
            except Exception as err:  # noqa: BLE001 - any failure here means fallback
                s.done(st, "failed", str(err)[:300])
                return False
    return False


def start_thinking(s):
    """Flash the thinking scene in the background; returns a join() to call before the next flash."""
    st = s.step("show thinking animation")

    def work():
        try:
            flash.flash_prebuilt(HERE / "scenes" / "thinking.cpp")
            s.done(st)
        except flash.FlashError as e:
            s.done(st, "failed", e.stage)
    t = threading.Thread(target=work)
    t.start()
    return t.join


def dream_to_board(s, transcript, wait_for_board=lambda: None):
    s.transcript = transcript
    st = s.step("Claude writes the scene")
    try:
        function, attempts = generate.generate(transcript)
        (s.dir / "claude.json").write_text(json.dumps(attempts, indent=2))
        s.done(st, detail=" + ".join(f"{a['kind']} {a['seconds']} s" for a in attempts))
    except Exception as err:  # noqa: BLE001
        s.done(st, "failed", str(err)[:300])
        wait_for_board()
        return fallback(s)
    wait_for_board()  # the USB port is shared: let the thinking upload finish first
    if show_dream(s, function):
        s.outcome = "dream shown"
    else:
        fallback(s)


def fallback(s):
    st = s.step("show fallback moon")
    try:
        flash.flash_prebuilt(HERE / "scenes" / "fallback.cpp")
        s.done(st)
    except flash.FlashError as e:
        s.done(st, "failed", e.stage)
    s.outcome = "fallback shown"


def restore_previous(s):
    if LAST_DREAM.exists():
        st = s.step("restore previous dream")
        try:
            flash.flash(LAST_DREAM.read_text(), "previous-dream")
            s.done(st)
        except flash.FlashError as e:
            s.done(st, "failed", e.stage)


def run_typed(s, text):
    dream_to_board(s, text, start_thinking(s))


def run_call(s):
    call = phone.Call(s)                       # rings, plays greeting, records
    st = s.step("ringing")
    if not call.ring(timeout_s=30):
        s.done(st, "no answer")
        s.outcome = "no answer"
        return
    s.done(st, "answered")
    st = s.step("greeting + listening", "ends when the caller hangs up")
    wav, noise_floor = call.listen_until_hangup(s.end_call)
    s.done(st)
    process_recording(s, wav, noise_floor)


def process_recording(s, wav, noise_floor=None):
    """Speech check -> thinking scene + transcription -> dream. Audio is always deleted."""
    try:
        st = s.step("check for clear speech")
        samples, rate = transcribe.read_pcm(wav)
        ok, stats = transcribe.speech_check(samples, rate, noise_floor)
        s.done(st, "done" if ok else "failed",
               f"{stats['speech_s']} s of speech in {stats.get('duration_s', 0)} s")
        if not ok:
            s.outcome = "no clear speech: nothing generated"
            return
        wait_for_board = start_thinking(s)     # runs while we transcribe
        st = s.step("transcribe")
        text = transcribe.transcribe(wav, noise_floor)
    finally:
        wav.unlink(missing_ok=True)            # audio is never kept
    s.done(st, "done" if text else "failed", f"{len(text.split())} words" if text else "no words")
    if not text:
        wait_for_board()
        restore_previous(s)
        s.outcome = "no clear speech: nothing generated"
        return
    dream_to_board(s, text, wait_for_board)


def run_mic(s, wav):
    process_recording(s, wav)


def start(kind, target, *args):
    with LOCK:
        if STATE["busy"]:
            return False
        STATE["busy"] = True
        s = Session(kind)
        STATE["session"] = s

    def worker():
        try:
            target(s, *args)
        except Exception:  # noqa: BLE001
            (s.dir / "crash.log").write_text(traceback.format_exc())
            s.outcome = "error (see crash.log)"
        finally:
            if s.outcome == "running":
                s.outcome = "stopped"
            s.save()
            STATE["busy"] = False
    threading.Thread(target=worker, daemon=True).start()
    return True


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def reply(self, code, body, ctype="application/json"):
        data = body if isinstance(body, bytes) else json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == "/":
            self.reply(200, (HERE / "control.html").read_bytes(), "text/html; charset=utf-8")
        elif self.path == "/state":
            s = STATE["session"]
            self.reply(200, {"busy": STATE["busy"], "phone_ready": phone is not None,
                             "transcribe_ready": transcribe is not None,
                             "has_last_dream": LAST_DREAM.exists(),
                             "session": s.public() if s else None})
        else:
            self.reply(404, {"error": "not found"})

    def do_POST(self):
        # Only accept requests from this page (blocks other websites poking localhost).
        if self.headers.get("Origin") not in (None, f"http://127.0.0.1:{PORT}", f"http://localhost:{PORT}"):
            return self.reply(403, {"error": "forbidden"})
        if self.path == "/mic":
            if transcribe is None:
                return self.reply(409, {"error": "Transcription isn't installed."})
            length = int(self.headers.get("Content-Length") or 0)
            if not 44 < length <= 30_000_000:
                return self.reply(400, {"error": "Recording missing or too long."})
            SESSIONS.mkdir(exist_ok=True)
            wav = SESSIONS / f"mic-{time.time_ns()}.wav"
            wav.write_bytes(self.rfile.read(length))
            ok = start("laptop mic", run_mic, wav)
            if not ok:
                wav.unlink(missing_ok=True)
            return self.reply(200 if ok else 409, {"ok": ok} if ok else {"error": "A session is already running."})
        length = min(int(self.headers.get("Content-Length") or 0), 20000)
        body = json.loads(self.rfile.read(length) or b"{}")
        if self.path == "/ring":
            if phone is None:
                return self.reply(409, {"error": "Phone isn't set up yet (Phase 4)."})
            ok = start("call", run_call)
        elif self.path == "/typed":
            text = str(body.get("text", "")).strip()[:2000]
            if not text:
                return self.reply(400, {"error": "Type a dream first."})
            ok = start("typed", run_typed, text)
        elif self.path == "/reflash":
            if not LAST_DREAM.exists():
                return self.reply(409, {"error": "No dream shown yet."})
            ok = start("reflash", lambda s: (setattr(s, "outcome", "dream shown")
                                             if show_dream(s, LAST_DREAM.read_text()) else fallback(s)))
        elif self.path == "/end-call":
            s = STATE["session"]
            if s and STATE["busy"]:
                s.end_call.set()
            return self.reply(200, {"ok": True})
        else:
            return self.reply(404, {"error": "not found"})
        self.reply(200 if ok else 409, {"ok": ok} if ok else {"error": "A session is already running."})


if __name__ == "__main__":
    SESSIONS.mkdir(exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"Open Studios control page: http://127.0.0.1:{PORT}")
    server.serve_forever()
