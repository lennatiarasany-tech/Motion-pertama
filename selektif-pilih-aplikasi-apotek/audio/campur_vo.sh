#!/usr/bin/env bash
# Campur VO + musik + SFX -> final.wav (sekitar -14 LUFS, standar TikTok).
# VO dinaikkan ke sekitar -16 LUFS, musik diturunkan dan otomatis "ducking" saat VO bicara.
set -e
cd "$(dirname "$0")"
ffmpeg -hide_banner -loglevel error -y -i vo-dhawa.mp3 -i musik.wav -i sfx.wav -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,volume=8dB,apad=whole_dur=94[vo];\
[vo]asplit=2[vo1][vosc];\
[1:a]volume=-9dB[m];\
[m][vosc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=450:makeup=1[md];\
[2:a]volume=2dB[s];\
[vo1][md][s]amix=inputs=3:normalize=0:duration=longest,atrim=0:94,loudnorm=I=-14:TP=-1.0:LRA=11,aresample=48000[out]" \
-map "[out]" -c:a pcm_s16le final.wav
