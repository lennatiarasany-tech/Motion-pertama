#!/bin/bash
# gambar uji untuk tokoh
cd "$(dirname "$0")"; rm -f cek/*
for v in ${@:-A}; do V=$v node potret.js adegan01-a=0.3 adegan01-b=4.2 adegan05-a=23.3 adegan05-b=25.5 adegan07-a=31 adegan07-b=32.4 adegan07-c=33.9 adegan07-d=35.4 adegan09-a=43.9 adegan09-b=45.9 adegan11-a=54.5 adegan11-b=56.2
ffmpeg -v error -y -f image2 -pattern_type glob -i "cek/$v-adegan*.png" -vf "scale=540:-1,tile=4x3:padding=12:margin=12:color=white" -frames:v 1 cek/00-lembar-$v.png; done
