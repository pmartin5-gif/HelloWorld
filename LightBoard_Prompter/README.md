# LightBoard Prompter

An email-to-animation system for a physical 32 × 32 LED matrix driven by an ESP32. A creative prompt enters through Gmail or the private Prompt Lab, a model produces a drawing function, GitHub Actions compiles and publishes firmware, and the board installs compatible updates over Wi-Fi and reports a healthy boot.

## Start here

Read [RESUME.md](RESUME.md) first. Its November 30, 2026 reorganization handoff records the locally repaired paths and the remaining live migration. The November 29 handoff below it records the earlier verified service, selected generation brief, model settings, and installation evidence.

**Reorganization status:** the restored source and workflow paths pass the recorded local checks, but coordinated source publication and live Apps Script updates remain pending. See [reorganization-verification.json](cloud/reorganization-verification.json). The earlier working-service record does not establish the current live state.

The established email interface is a plain-text creative prompt to **ixdbot.beepboop@gmail.com** with subject **Lightboard**. The saved service configuration accepts any valid sender without a `%%%` marker and processes requests one at a time with six-minute delivery spacing. Once the system is configured, the board needs power and its provisioned Wi-Fi; the development computer is not required for routine delivery. Complete the migration described in the current handoff before assuming delivery works from the reorganized repository.

## How the pieces fit

1. Gmail intake and the private Lab record a prompt and bind it to a queue attempt.
2. The generation request produces a candidate `restState(unsigned long now)` function. The selected standing instructions are in [generationBrief.md](generationBrief.md); request settings are in [cloud/gemini-request.json](cloud/gemini-request.json).
3. Cloud code checks the editing boundary, source identity, and provenance, then compiles against the sealed device foundation and pinned libraries.
4. Publication checks image size, hashes, and release readbacks before updating the feed.
5. An eligible board downloads and installs the firmware, checks boot health, and sends an authenticated installation report. A successful build or publication alone is not installation confirmation.

The saved default uses `gemini-4-hydrogen`, high thinking, and a 65,536 output-token limit. The recorded policy uses one request per attempt, with no automatic model fallback, retry, or creative repair loop. See the current handoff for the exact owner decisions.

## Folder guide

| Location | Role |
| --- | --- |
| [cloud](cloud/README.md) | Source validation, pinned builds, publication, queue binding, and saved-response maintenance |
| [device](device/README.md) | ESP32 runtime, OTA policy, foundation lock, device diagnostics, and recovery records |
| [email](email/README.md) | Private Apps Script intake, persistent queue, GitHub integration, scheduler, and Prompt Lab |
| [reporting](reporting/README.md) | Separate Apps Script receiver for authenticated healthy-installation reports |
| [tests](tests/README.md) | Offline Python, Node.js, and native C++ checks |
| [experiments](experiments/README.md) | Dated model trials, saved generation responses, previews, and validation evidence |
| [backups](backups/README.md) | November 6 snapshots of the earlier local automation and firmware |
| `.build/` | Ignored local build/evidence outputs; not required reading for the overview |

## Top-level files

| File | Purpose |
| --- | --- |
| [RESUME.md](RESUME.md) | Current handoff followed by historical checkpoints |
| [generationBrief.md](generationBrief.md) | Selected standing generation instructions and creative-prompt placeholder |
| [generate_candidate.py](generate_candidate.py) | Makes one generation request and records a candidate; does not deploy it |
| [check_api_connection.py](check_api_connection.py) | DNS/TLS/HTTP diagnostic without reading an API key or generating content |
| [test_gemini_api.py](test_gemini_api.py) | Manual network/API smoke test; separate from offline regression checks |
| [projectPlan.md](projectPlan.md) | Milestone plan and dated progress records |
| [hardwareRecord.md](hardwareRecord.md) | Hardware identification, toolchain, measurements, and recovery history |
| [modelVerification.md](modelVerification.md) | Earlier model evaluation and technical/visual findings |
| [lightBoardAgent.md](lightBoardAgent.md) | Captured instructions for the earlier local workflow |
| [documentation.md](documentation.md) | Original conversation and implementation record |

## Local inspection

Python orchestration uses the standard library. Node.js runs the Apps Script mocks; some tests also need `clang++` or `c++`. Firmware compilation needs the pinned Arduino CLI 1.5.1, ESP32 core 2.0.17, and preserved PxMatrix 1.8.2 / Adafruit GFX 1.13.0 / BusIO 1.17.4 sources.

From this folder, verify the preserved baseline/library inventory without compiling or accessing a device:

```sh
python3 cloud/build.py --verify-only
```

See the [test guide](tests/README.md) for focused offline checks. `test_gemini_api.py` is a network client, and its normal invocation generates content; use the offline test modules when you only want regression checks.

Credentials live in private service settings, the local private key file, or device NVS. Follow the existing setup/recovery guides for operational work. Historical non-OTA builders and archived USB helpers are preserved for reference; normal operation uses the sealed OTA foundation. USB/serial recovery procedures are documented in [device/README.md](device/README.md).
