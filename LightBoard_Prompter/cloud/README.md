# LightBoard Cloud — Build and Publication

Start with the [current handoff](../RESUME.md) and [project overview](../README.md). The sections below labeled historical baseline describe the original non-OTA build. Current routine delivery uses the sealed OTA foundation, email/Lab orchestration, and authenticated installation reporting.

## Code guide

| File or folder | Role |
| --- | --- |
| `scene.py` | Validate the editable drawing-function boundary and saved generation provenance |
| `ota_build.py` | Compose and compile against the sealed runtime and pinned build inputs |
| `prompt_build.py` | Build an exact recorded prompt response; generation is handled separately |
| `ota_publish.py` | Validate and optionally publish an OTA package |
| `email_pilot.py` | Bind email/Lab attempts to generation/build/publication results |
| `runtime_update.py` | Rebuild an explicitly supplied saved response without loading model credentials |
| `queue_binding.py`, `queue_publication.py` | Bind saved-build attempts and publication to queue records |
| `gemini-request.json` | Shared generation-request settings |
| `build-lock.json` | Pinned toolchain, source inventory, board profile, and baseline identity |
| `firmware/`, `vendor/` | Preserved baseline sketch and third-party library sources, checked against the exact lock inventory |
| `build.py`, `publish.py` | Historical non-OTA baseline build and publication helpers |

The firmware and vendor trees have an exact file inventory; keep explanatory additions outside those preserved trees. Library READMEs and license files remain with their original sources.

## Guides and evidence

[Prompt build](prompt-build.md), [controlled OTA publication](ota-publication.md), and [runtime maintenance](runtime-health.md) describe individual stages. Many contain dated checkpoints; use [RESUME.md](../RESUME.md) for current operating state. JSON verification records and `ota-foundation-history/` retain historical results.

For an offline preserved-input check, run from the parent `LightBoard_Prompter` folder:

```sh
python3 cloud/build.py --verify-only
```

This verifies inventory and hashes without compiling, generating, publishing, or accessing a device. See the [test guide](../tests/README.md) for focused regression checks.

## Historical baseline build

**Historical prompt-build milestone:** See [prompt-build.md](prompt-build.md). The baseline sections below describe the original non-OTA build, which must not overwrite the OTA board. The current reorganization/migration status is recorded in [RESUME.md](../RESUME.md).

**Verified:** November 9, 2026

This is Step 4: compile a known working scene on GitHub. It needs no Lightboard, USB connection, model key, or Gemini request. It has no upload, OTA, email, release-publication, or deployment step.

## Preserved build inputs

- Arduino CLI 1.5.1 and ESP32 core 2.0.17.
- The full board options from the last recorded successful upload, including 4 MB configured flash and the default partition layout.
- The exact uploaded November 6, 18:44 source, with the ruby and moonstone stack over a bronze base. The `.ino` contents are unchanged; the folder and file are renamed together to `LightboardBaseline` for a portable Arduino sketch.
- The exact installed PxMatrix 1.8.2, Adafruit GFX 1.13.0, and Adafruit BusIO 1.17.4 sources, with their licenses, under `vendor/`. PxMatrix 1.8.2 was not in the locally cached library index, so this build uses its preserved source rather than selecting a different version.
- A SHA-256 inventory in `build-lock.json`, checked before and after compilation.

`local-verification.json` records the isolated Mac build. It passed with a 290,944-byte application binary and 21,984 bytes of static DRAM. The 1,310,720-byte application slot leaves 1,019,776 bytes of image headroom. This is a build measurement, not runtime heap or a physical flash-capacity measurement. Linux output may differ because of host/toolchain build details. The first GitHub Linux build subsequently passed in 53 seconds: application 290,960 bytes, static DRAM 21,984 bytes. Its archive digest, file checksums, source hash, dependency lock, and commit all verified after download. See `github-verification.json` and [the successful run](https://github.com/pmartin5-gif/HelloWorld/actions/runs/42720712106).

The revised creative prompt lives in `../generationBrief.md`. This baseline-only build does not regenerate a scene or test the revised per-pixel brightness instructions.

## Cost controls

The workflow is `.github/workflows/lightboard-baseline.yml` at the repository root.

- It runs only through the manual **Run workflow** button.
- The job is skipped before runner allocation if the repository is private.
- It uses the standard `ubuntu-24.04` hosted runner, with a 20-minute timeout and serialized jobs.
- It uses no Actions cache, model API, paid runner, or paid fallback.
- **Save firmware** defaults to off. Compile-only runs create no stored firmware artifact.
- An explicitly requested download contains only three binary files, a build report, and checksums, with one-day retention.

On November 9, GitHub's account UI showed GitHub Free, Actions storage **0 GB used / 0.5 GB included**, and an existing account-level **$0 Actions budget** marked **Usage blocked**. These settings were inspected without changing them. Confirm that the spending stop and sufficient free storage still apply before selecting **Save firmware**. If the free allowance is unavailable, leave downloads off and defer that part of the milestone.

GitHub documents [free standard runners for public repositories and separate storage billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Short retention alone does not guarantee free storage; the account's allowance and spending stop matter.

## Run on GitHub after publication

1. Review the Lightboard files and publish this workflow and build folder to the default branch. Keep unrelated working-tree changes out of the commit. The workflow must exist on the default branch to appear as a new manual workflow.
2. Open the repository's **Actions** tab and choose **Lightboard baseline build**.
3. Select **Run workflow**. Leave **Save firmware** off for compilation only. Turn it on only after confirming the free-storage conditions above.
4. Wait for a successful **Compile the baseline with the pinned core** step. A successful local build is not a successful GitHub run.
5. If downloads were enabled, download the `lightboard-baseline-…` artifact from the run's summary. Unzip it and verify `SHA256SUMS` with `shasum -a 256 -c SHA256SUMS` on the Mac.

The artifact contains:

- `LightboardBaseline.ino.bin`: application image.
- `LightboardBaseline.ino.bootloader.bin`: bootloader image.
- `LightboardBaseline.ino.partitions.bin`: partition table image.
- `build-report.json`: versions, source/build-lock hashes, binary hashes, and size measurements.
- `SHA256SUMS`: checksums for the other four files.

This firmware has no Wi-Fi update support. Downloading or compiling it does not install it on the board or verify its physical behavior. Device installation remains a later, separately controlled step.

## Local validation

Verify preserved input hashes without a compiler or network:

```bash
python3 cloud/build.py --verify-only
```

Reproduce the local compile using the already installed toolchain on this Mac:

```bash
python3 cloud/build.py \
  --cli '/Applications/Arduino IDE.app/Contents/Resources/app/lib/backend/resources/arduino-cli' \
  --data-dir /Users/pmartin5/Library/Arduino15
```

Run these commands from `LightBoard_Prompter`. Build outputs go under the ignored `.build/` folder. User libraries, build files, and CLI configuration are isolated from the live IDE sketch and helper. The `--data-dir` option reads the installed core; it cannot be combined with `--install-core`.

For the GitHub runner, `--install-core` installs the pinned core into the build's own data directory. The three drawing libraries are already preserved in the repository. The build script verifies the CLI and installed core versions and rejects altered source/library files. It never runs a serial or upload command.

## Remaining checks

- [x] Confirm repository visibility, observed free storage, and the existing spending stop.
- [x] Preserve and verify the uploaded baseline and dependencies.
- [x] Compile the isolated copy locally and verify the resulting checksums.
- [x] Published the reviewed workflow/build files to main in commit `3ee1965`.
- [x] Observed successful GitHub Linux run `42720712106` (53 seconds).
- [x] Downloaded cloud artifact `13720520896` and verified the archive/file checksums and source/build metadata.

The subsequent free Flash-Lite API diagnostic passed. Step 5's integrated prompt-to-firmware implementation is described in [prompt-build.md](prompt-build.md). After diagnosing the `rand()` validator false positive, fix `1cd37ca` was published. [Saved-response run 42742746935](https://github.com/pmartin5-gif/HelloWorld/actions/runs/42742746935) passed reuse, validation, and pinned cloud compilation: **291,200-byte application**, all 84 pinned inputs verified, generation skipped. No artifact was uploaded; report/checksum inspection remains deferred. The user deferred creative review, which is not a prerequisite.

## Saved cloud result

The local ZIP is `../.build/cloud-run-42720712106/firmware.zip`. Its extracted files and `build-report.json` are under `../.build/cloud-run-42720712106/firmware/`; the job log and success screenshot are saved alongside them. These files are ignored by Git. `github-verification.json` is the durable verification record. The one-day GitHub artifact expires November 10, 2026, at 23:29 UTC; the local copy remains available.

The first run produced a nonblocking notice that the pinned Arduino setup action declares Node 20. GitHub executed it successfully on Node 24. No dependency or firmware change was needed for this run.
