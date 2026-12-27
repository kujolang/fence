#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
: "${BLOODSHOT:?Set BLOODSHOT to a configured Bloodshot checkout}"
cp fence.blood "$BLOODSHOT/src/examples/flagship/"
(cd "$BLOODSHOT" && ./scripts/bloodshot verify fence && ./scripts/bloodshot render fence target/fence.mp4 --no-audio)
cp "$BLOODSHOT/target/fence.mp4" gate.mp4
ffmpeg -v error -y -i "$BLOODSHOT/target/fence.wav" -c:a flac gate.flac
