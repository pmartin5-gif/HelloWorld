#!/bin/bash
# Put the ESP32 back exactly as it was on December 13, 2026 (old email/OTA workflow).
# Writes the full 4 MB backup: bootloader, partition table, both app slots,
# boot selection, Wi-Fi settings (NVS) and everything else.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
IMAGE="$HERE/esp32-backup/full-flash-20261213-125833.bin"
EXPECTED_SHA="69ade966bebfb03bc63a2c447c47e28e979a5e548af5985a621dc3f79bbd578a"
ESPTOOL="$HOME/Library/Arduino15/packages/esp32/tools/esptool_py/4.5.1/esptool"
PORT="${1:-/dev/cu.usbserial-0001}"

[ -f "$IMAGE" ] || { echo "Backup image missing: $IMAGE"; exit 1; }
ACTUAL_SHA="$(shasum -a 256 "$IMAGE" | cut -d' ' -f1)"
[ "$ACTUAL_SHA" = "$EXPECTED_SHA" ] || { echo "Backup image checksum does not match; not writing."; exit 1; }
if lsof "$PORT" >/dev/null 2>&1; then
  echo "$PORT is in use (close Arduino IDE Serial Monitor / stop the Open Studios service)."; exit 1
fi

echo "Restoring old workflow firmware to $PORT (takes a few minutes)..."
# 115200 baud: faster speeds produced serial errors with this board's USB adapter.
# esptool checks a hash of every written region before finishing.
"$ESPTOOL" --chip esp32 --port "$PORT" --baud 115200 write_flash \
  --flash_mode keep --flash_freq keep --flash_size keep 0x0 "$IMAGE"
echo "Done. The board restarts into the old workflow firmware."
