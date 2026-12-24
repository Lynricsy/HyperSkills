#!/usr/bin/env bash
# Fade the sponsor logo in at 2 s and out at 8 s, bottom right.
# logo.png is a transparent PNG.
set -euo pipefail

ffmpeg -y -i "$1" -i logo.png -filter_complex \
  "[1:v]scale=240:-2,format=rgba,fade=t=in:st=2:d=1:alpha=1,fade=t=out:st=8:d=1:alpha=1[logo];\
   [0:v][logo]overlay=W-w-40:H-h-40" \
  -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a copy "$2"
