#!/bin/bash
# render MP4 tanpa audio. Durasi diatur di bagian atas animasi.js
cd "$(dirname "$0")"; D=$(mktemp -d)
for i in 0 1 2 3; do node render.js $i 4 $D & done; wait
for i in 0 1 2 3; do echo "file $D/b$i.mp4"; done > $D/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/l.txt -an -c:v copy -movflags +faststart yang-paling-penting-buat-apoteker.mp4; rm -r $D
