#!/usr/bin/env bash
# Build all ShubhCard reels: frames -> silent MP4 -> music -> final MP4 (1080x1920, 30fps, AAC).
# Usage: ./build.sh          (all reels)
#        ./build.sh 2        (only reel 2)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
for r in ${1:-1 2 3}; do
  node render.js "$r"
  python3 music.py "out/reel$r.json" "out/reel$r.wav"
  ffmpeg -y -loglevel error -i "out/reel$r-silent.mp4" -i "out/reel$r.wav" \
    -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "out/ShubhCard-Reel-$r.mp4"
  rm -f "out/reel$r-silent.mp4" "out/reel$r.wav" "out/reel$r.json"
  echo "done: out/ShubhCard-Reel-$r.mp4"
done
