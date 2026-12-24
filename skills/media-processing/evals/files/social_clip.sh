#!/usr/bin/env bash
# Cut a captioned highlight out of a full-length talk.
# Usage: social_clip.sh talk.mp4 talk.srt 00:10:00 00:10:30 clip.mp4
# talk.srt covers the whole talk. Some talks come from the old SD camera:
# 720x576 with SAR 64:45, shown as 16:9.
set -euo pipefail

SRC="$1"; SRT="$2"; FROM="$3"; TO="$4"; OUT="$5"

ffmpeg -y -ss "$FROM" -i "$SRC" -to "$TO" \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:-1:-1,setsar=1,subtitles=$SRT" \
  -vsync cfr -r 30 \
  -c:v libx264 -crf 20 -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart \
  "$OUT"
