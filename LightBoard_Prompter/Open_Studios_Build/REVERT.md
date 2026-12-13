# Reverting to the old workflow

## What the backup is

`esp32-backup/full-flash-20261213-125833.bin` is a complete copy of the ESP32's 4 MB flash memory. It was taken on December 13, 2026, before any Open Studios work touched the board.

- SHA-256: `69ade966bebfb03bc63a2c447c47e28e979a5e548af5985a621dc3f79bbd578a`
- Chip: ESP32-D0WD-V3 (rev 3.1), 4 MB flash, MAC `5c:01:3b:be:f1:64` (`esp32-backup/chip-info-*.txt`)
- Contents: bootloader, partition table, both OTA app slots (app0, app1), boot selection (otadata), settings (NVS: the stored Wi-Fi network and the old firmware's update state), SPIFFS and coredump.

**This file contains the stored Wi-Fi password.** It's excluded from git by `.gitignore`. Keep it only on this laptop, and don't share or upload it.

### How it was verified
Every region was compared against the board after the read. Bootloader, partition table, otadata, app0, app1, SPIFFS and coredump all matched exactly. NVS differed by 29 bytes in one page. The firmware appends a small record each time the board starts, and the board restarted twice during verification. A second read confirmed those bytes were only new appended entries (bits that only went from 1 to 0, with no page erased). So the backup holds a consistent, valid NVS from just before those restarts.

## How to restore

1. Stop the Open Studios service. Close Arduino IDE's Serial Monitor if it's open.
2. With the ESP32 connected by USB, run:

   ```sh
   ./Open_Studios_Build/restore_old_workflow.sh
   ```

   (Run it from `LightBoard_Prompter`. If the USB port has a different name, pass it as the first argument.)
3. Wait a few minutes. The board restarts into the old firmware, connects to the saved Wi-Fi and resumes the email/OTA workflow.

The script refuses to run if the backup's checksum is wrong or if the port is busy.

## What a restore does and doesn't cover

- **Covered:** everything on the ESP32 goes back to the moment of backup: firmware, current scene, Wi-Fi settings and the old firmware's update settings. Nothing outside `Open_Studios_Build/` was ever changed, so the old project files are already intact.
- **Not covered (outside this laptop):** the old workflow's cloud side (Gmail intake, Apps Script, GitHub Actions, Gemini key) keeps running on its own. Open Studios work doesn't touch it. If something expires there independently, a restore won't fix that.
- **Emails sent during the show:** the old system may publish prompts that arrive while Open Studios runs. After a restore, the board may install the newest one.

## Round-trip test

| Date | Result |
| --- | --- |
| 2026-12-13 | **Passed (board side).** Player flashed (`stones`, user saw it), then `restore_old_workflow.sh` ran: 2 min 38 s, esptool "Hash of data verified". Old firmware booted `ota-pilot-eca2740520a920b1d6b03ece` on app1, ota_state 2 (valid), boot health passed, automatic updates on, credentials present. First Wi-Fi attempt failed (status 4). The 60 s retry connected (status 3), sent its authenticated installation report, and fetched the update feed from GitHub (HTTP 200). User confirmed the board showed the same scene as before the test. **Round trip fully passed.** |
