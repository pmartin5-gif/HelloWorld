# LightBoard Offline Checks

Focused regression checks for source boundaries, generation provenance, firmware packaging, queue and email behavior, OTA policy, diagnostics, and authenticated device reporting.

Run the commands below from the parent **LightBoard_Prompter** folder. Python checks use `unittest`; Node.js checks use built-in test/assertion modules and Apps Script mocks. Native runtime harnesses require `clang++` or `c++`.

## Examples by area

| Area | Files |
| --- | --- |
| API and candidate handling | `test_api_access.py`, `test_candidate_generation.py`, `test_prompt_build.py` |
| OTA foundation, transport, publication | `test_ota_foundation.py`, `test_ota_https_diagnostics.py`, `test_ota_publication.py`, `test_prompt_ota.py` |
| Saved-response maintenance | `test_runtime_update.py` |
| Queue binding and publication | `test_queue_binding.py`, `test_queue_publication.py`, `test_github_queue.cjs`, `test_persistent_queue.cjs` |
| Email intake and scheduling | `test_email_intake.cjs`, `test_email_diagnostics.cjs`, `test_continuous_email.cjs` |
| Prompt Lab | `test_prompt_lab.py`, `test_prompt_lab_ui.cjs` |
| Reporting and native diagnostics | `test_device_reporting.cjs`, `test_feed_probe.py`, `test_wifi_diagnostics.py` |

For a focused check:

```sh
python3 -m unittest discover -s tests -p 'test_prompt_build.py' -v
node tests/test_device_reporting.cjs
```

For infrastructure work requiring broader coverage, the Python suite can be selected with:

```sh
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

Run the relevant `tests/test_*.cjs` files separately with Node.js. The C++ files (`ota_policy.cpp`, `https_probe.cpp`, `feed_probe.cpp`, and `wifi_diagnostics.cpp`) are harness inputs compiled by their corresponding Python tests; they are not ESP32 sketches to upload.

These checks mock network/service behavior or use native harnesses. They do not establish live cloud access, actual ESP32 installation, Wi-Fi behavior, visual quality, or physical rollback recovery. Existing JSON evidence and [the current handoff](../RESUME.md) record separate observed results.

The top-level `../test_gemini_api.py` is a manual network/API smoke test, separate from this directory's offline checks. Full regression runs are intended for infrastructure changes or relevant failures; routine scene generation uses the narrower gates documented in the cloud pipeline.
