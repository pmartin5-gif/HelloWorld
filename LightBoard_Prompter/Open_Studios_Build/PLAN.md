# Open Studios Build: plan for review

**Drafted:** December 13, 2026
**Status (December 13, 2026):** Phase 0 done (full ESP32 backup; restore round-trip passed, see `REVERT.md`). Phase 1 done (player firmware, dream brief, Claude generation, safety check, thinking and fallback scenes). Phase 2 done (whisper.cpp + large-v3-turbo model; speech check rejects noise, silence and distant talk in synthetic tests). Phase 3 control page working with typed dreams and laptop-mic recordings: about 50 to 65 s from hang-up to board. Phase 4 (phone) is waiting on hardware.

## The workflow

1. Admin presses **Ring** on a control page on the laptop.
2. The 90s phone rings. A visitor picks it up.
3. The caller hears the classic three-note telephone intercept tones, then the announcer voice **Samantha** says: "Good morning. Tell me your dreams. I will turn them into a picture." Then a beep signals them to start.
4. The visitor describes their dream for as long as they like. **The answer ends only when they hang up.** There's no silence timeout and no time limit the caller would notice.
5. The board switches to a **thinking animation**. The laptop transcribes the recording and then **deletes the audio**. If the recording has no real speech in it, the workflow stops: the board goes back to the previous scene and nothing is generated.
6. Claude turns the transcript into a `restState()` animation using the new Open Studios brief.
7. The laptop compiles the animation and flashes it to the ESP32 over USB. The light board shows the dream.

After step 1, nothing needs a person.

## Main design decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Where everything runs | On this laptop, as one small local Python service | Your M2 Max can handle all of it. No GitHub, Gemini, email or Wi-Fi delivery is involved. |
| Phone ↔ laptop | HT801 plugs into the laptop by Ethernet. The laptop calls the HT801 **directly by IP address** | **No VoIP account, phone number or SIP provider is needed.** No phone server (like Asterisk) is needed either. |
| Speech-to-text | whisper.cpp, running locally | Free and offline. Takes a few seconds per answer on your Mac. |
| Code generation | Claude Code in headless mode (`claude -p`), already installed and logged in on this laptop | No new account or API key. It uses your existing Claude login. |
| ESP32 delivery | Compile with the Arduino CLI already bundled in Arduino IDE (1.5.1), then upload over USB | Takes seconds, has no Wi-Fi dependency, and uses the same pins, core (2.0.17) and libraries as today. |
| ESP32 firmware | A simple USB "player" sketch based on your original `Play_Test.Working_Code` sketch, which has the same pins | It's small and quick to compile, and it has no networking, so no email update can overwrite a dream during the show. |
| Admin button | A local web page (`http://localhost:…`) served by the service | See the note on artifacts below. You can open it in any browser, including the browser pane in Claude desktop. |

### Why the button isn't a Claude artifact

I looked into doing this with an artifact, as you suggested. It won't work as the whole system. Artifacts run inside a locked-down web page on claude.ai. That page can't reach USB ports, can't place a phone call to the HT801, can't run the Arduino compiler, and usually can't even reach `localhost`. Those parts have to run on the laptop no matter what. So the simplest setup is to have the laptop service show its own button page. It looks and works the same as an artifact would: one button, plus a live status log, the transcript and a preview of the code.

## Signal and wiring map

```
[90s phone] --RJ11 phone cord--> [HT801 "Phone" port]
[HT801 "Internet/LAN" port] --Ethernet cable--> [USB-C Ethernet adapter] --> [MacBook]
[HT801 power jack] <-- HT801 power supply
[ESP32] --USB (already connected, /dev/cu.usbserial-0001)--> [MacBook]
[ESP32] --existing ribbon/pins--> [32x32 light board]   (unchanged)
```

On the Ethernet link, the laptop and the HT801 use fixed addresses: laptop `192.168.50.1`, HT801 `192.168.50.2`. The link doesn't need internet. The laptop still needs Wi-Fi internet for Claude.

## Folder layout (all new; nothing outside this folder changes)

```
Open_Studios_Build/
  PLAN.md               this file
  brief.md              new brief: LED style guidance kept, adapted for dreams
  config.json           HT801 IP, serial port, timings, voice lines
  service.py            control page + runs one session from start to finish
  phone.py              ring, play greeting, record answer, hang up (SIP + RTP, G.711)
  transcribe.py         calls whisper.cpp
  generate.py           calls `claude -p` with brief + transcript, extracts restState()
  validate.py           blocks delay/malloc/network/showBuffer etc. before compiling
  flash.py              wraps restState in the player sketch, compiles, uploads
  player/               USB player sketch template (pins from Play_Test baseline)
  audio/                greeting.wav, closing.wav (generated or your own recordings)
  fallback/             a built-in "dreaming" scene shown if generation fails
  sessions/             one folder per call: recording, transcript, code, logs (git-ignored)
  esp32-backup/         full flash image of the board as it is today (git-ignored)
  REVERT.md             how to put the old workflow back
```

## Build phases

Most of this can be built **now**, before the phone hardware arrives. Only Phase 4 needs the new cables.

### Phase 0: Safety backup (now; ESP32 is already connected)
- Read the ESP32's entire 4 MB flash to `esp32-backup/` with the `esptool` that comes with the ESP32 core. This copies the firmware, Wi-Fi settings and current scene. It's read-only and changes nothing on the board.
- Write `REVERT.md`. Restoring is one command that writes the image back, after which the board runs the old workflow exactly as before.
- Record which commit this plan started from, so nothing in the old folders gets touched.

### Phase 1: Light board path (now)
- Build the player sketch from the Play_Test baseline and compile it with the pinned toolchain.
- **First flash:** upload the player with a known scene and check the board visually.
- Write `brief.md`. Keep the technical contract and all the LED style guidance, and add dream-interpretation framing: pick one central image from the dream, make it legible on 32×32, and use motion.
- Write `generate.py`, `validate.py` and `flash.py`. Test typed text → Claude → compile → flash.
- Thinking animation: a fixed scene that's flashed as soon as the caller hangs up. Flashing it takes about 10 s, but it runs while the transcript is being made, so it adds almost no total time.
- No-speech guard (speech vs. background noise): the handset mic sits right at the caller's mouth, so direct speech is much louder than room noise. The guard (1) measures the room-noise floor during the greeting and only counts audio well above it as speech, (2) requires a minimum amount of that speech, (3) uses Whisper's own "no speech" confidence scores, and (4) requires at least about 3 real words and filters out phrases Whisper is known to invent. If the check fails, nothing is generated. Thresholds will be tuned with test calls in a noisy room.
- Failure policy: if compiling fails, send the compiler errors back to Claude once. If it fails again, show the fallback "dreaming" scene and log it. The visitor always sees something.

### Phase 2: Speech-to-text (now)
- Install whisper.cpp with Homebrew and download an English model.
- Test it on recordings made with the laptop mic, saved at 8 kHz to sound like a phone line.

### Phase 3: Control page and orchestration (now)
- `service.py`: the button page, a live status log for each step, the last transcript, a code preview and a "re-flash last scene" button.
- Run the full flow with a "fake phone" (a laptop-mic recording) so everything except the phone is tested end to end.

### Phase 4: Telephone (needs the cables and adapter)
- Connect and power the HT801. Set the laptop's Ethernet address. Configure the HT801 for direct IP calls.
- Write `phone.py`: send the call (SIP INVITE), ring for up to 30 s, play the greeting, record the caller's audio until the HT801 reports a hang-up (SIP BYE).
- There's no automatic cap. If a handset is ever left off the hook, the **End call** button on the control page ends the call and processes what was said.
- Backup option if my own SIP code has trouble with the HT801: drive `baresip`, an established SIP client installed with Homebrew, instead.

### Phase 5: Rehearsal
- Do 10+ test calls in a row, timing each step.
- Test failure cases: nobody picks up, caller is silent, caller hangs up early, Claude fails, compile fails, USB unplugged.

## Expected timing (after the visitor stops talking)

| Step | Estimate |
| --- | --- |
| Thinking animation flash (runs alongside transcription) | ~10 s |
| Transcription | ~2–5 s |
| Claude generates code | ~20–60 s (the biggest variable) |
| Compile (cached core) | ~10–30 s |
| USB upload | ~5–10 s |
| **Total** | **about 45 s – 2 min** |

The old pipeline (email → Gemini → GitHub build → Wi-Fi install) was several minutes.

## Steps YOU need to do by hand

### Buy or find
1. **RJ11 telephone cord** (standard phone line cord, any length).
2. **HT801 power supply.** Check the label on the bottom of the HT801 for the exact voltage and current. Grandstream's HT80x supplies are 12 V DC / 0.5 A, but the label is what counts. A Grandstream-branded one avoids guesswork.
3. **USB-C to Ethernet adapter** (any common brand).
4. **Short Ethernet cable** (Cat5e or Cat6).

### Once the hardware is here
5. Plug everything in as shown in the wiring map. Make sure the phone's ringer switch is on.
6. Find the HT801's admin password. Newer units print a random password on the bottom label. Older ones use `admin` / `admin`. Tell me which one it is, but don't paste the password into chat; you'll type it into the HT801's web page yourself.
7. Give the laptop a fixed Ethernet address in System Settings → Network → the USB Ethernet adapter. I'll give you the exact values. This needs your Mac admin password, so you'll do it.
8. Log in to the HT801's web page and change a few settings, which I'll list exactly: turn SIP registration off, allow direct IP calls, set the codec to PCMU, and give it a fixed IP of 192.168.50.2. I can walk you through it screen by screen.
9. If macOS asks whether Python can accept incoming network connections, click **Allow**. The phone audio needs it.

### Approvals along the way
10. Approve the Homebrew install of `whisper-cpp` (and `baresip` only if we need the backup option).
11. Approve the one-time ESP32 backup read (Phase 0) and the first USB flash (Phase 1).
12. Do the rehearsal calls in Phase 5 and tell me what you see on the board.

**No accounts to create.** No VoIP provider, phone number, SIP account, API key or GitHub setup is needed. Claude runs on your existing Claude Code login.

## Reverting to the old workflow

1. Stop the Open Studios service (close it, or press Ctrl+C).
2. Run the one restore command in `REVERT.md`. It writes the Phase 0 backup back onto the ESP32: the old firmware, Wi-Fi settings and current scene.
3. The board then works with the email/OTA workflow again. Nothing in the old folders was ever changed.

Note: the old email intake keeps running in the cloud while the show is on. If someone emails a prompt during Open Studios, the old system may publish it. The board would install it only after you restore. If you'd rather avoid that, pause email intake yourself; this plan doesn't touch it.

## Known risks

| Risk | Mitigation |
| --- | --- |
| Venue Wi-Fi goes down, so Claude can't be reached | The fallback scene plays and the failure is logged. Optional later: add a local model as a backup. |
| Claude usage limits on your plan during a busy day | Track generation count in rehearsal. Switch to a Claude API key if needed. |
| The HT801 rejects direct calls with its default settings | The settings in step 8 handle this, and baresip is the backup option. |
| Phone audio is low quality (8 kHz) | Whisper handles telephone audio well. Rehearsal will confirm. |
| A new call starts while the last one is still flashing | The Ring button is disabled until the current session finishes. |
| A generated animation is ugly or hard to read | The style guidance in the brief, plus a quick look at results during rehearsal. |

## Decisions made (December 13, 2026)

1. **Greeting (final):** three-note intercept tones, then Samantha (macOS voice, slow announcer pace, phone-line treatment) saying "Good morning. Tell me your dreams. I will turn them into a picture.", then a 1 kHz beep. It's the only speech in the call. Rendered by `audio/make_greeting.py` → `audio/greeting.wav`.
2. **While working:** the board switches to a thinking animation, then to the new dream.
3. **Answer length:** no silence timeout and no limit. Hanging up ends the answer. The End call button covers a handset left off the hook. If there's no clear direct speech, nothing is generated.
4. **Records:** audio is deleted right after transcription. Transcripts, code and logs are kept in `sessions/`.
5. **No answer:** ring for 30 s, then give up and re-enable the Ring button.
6. **Closing line:** none. The greeting is the only speech.
