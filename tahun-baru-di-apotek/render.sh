#!/bin/bash
# render penuh: 4 proses sekaligus, lalu digabung dengan suara
set -e; cd "$(dirname "$0")"; D=$(mktemp -d); python3 susun_vo.py && python3 suara.py
for i in 0 1 2 3; do node render.js $i 4 $D & done; wait
for i in 0 1 2 3; do echo "file $D/b$i.mp4"; done > $D/l.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/l.txt -i suara.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart tahun-baru-di-apotek.mp4; rm -r $D
