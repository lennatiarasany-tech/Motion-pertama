"""Rapatkan jeda VO + sedikit percepat agar muat ≤59 dtk. Hasil: assets/audio/vo.wav + audio/vo_peta.json (waktu tiap potongan)."""
import json, subprocess, pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets/audio/vo/vo-asli-elevenlabs.mp3'
r = subprocess.run(['ffmpeg', '-i', str(SRC), '-af', 'silencedetect=n=-32dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', r)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', r)]
dur = float(re.findall(r'time=(\d+):(\d+):([\d.]+)', r)[-1][2]) + 60 * int(re.findall(r'time=(\d+):(\d+):([\d.]+)', r)[-1][1])
seg, cur = [], 0.0
for a, b in zip(st, en + [dur]):
    if a - cur > .05: seg.append([max(0, cur - .04), a + .04])
    cur = b
if dur - cur > .05: seg.append([cur - .04, dur])
# jeda baru per celah (index celah = sebelum potongan ke-i+1)
JEDA = {8: .34, 11: .45}          # sebelum "Nihil!" dan sebelum "Nah, beda cerita..."
gaps = [min(.2, seg[i + 1][0] - seg[i][1]) if i not in JEDA else JEDA[i] for i in range(len(seg) - 1)]
bicara = sum(b - a for a, b in seg)
MULAI, AKHIR = .12, 58.7
tempo = bicara / (AKHIR - MULAI - sum(gaps))
tempo = max(1.0, round(tempo, 3))
peta, t = [], MULAI
for i, (a, b) in enumerate(seg):
    d = (b - a) / tempo
    peta.append({'asli': [round(a, 3), round(b, 3)], 'baru': [round(t, 3), round(t + d, 3)]})
    t += d + (gaps[i] if i < len(gaps) else 0)
# rakit: potong tiap segmen, atempo, sisipkan hening
fl, ins = [], []
for i, p in enumerate(peta):
    a, b = p['asli']
    fl.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,atempo={tempo}[s{i}]")
    ins.append(f"[s{i}]")
    if i < len(peta) - 1:
        fl.append(f"anullsrc=r=44100:cl=mono,atrim=0:{gaps[i]}[g{i}]"); ins.append(f"[g{i}]")
fl.append(f"anullsrc=r=44100:cl=mono,atrim=0:{MULAI}[g0pre]")
fl.append('[g0pre]' + ''.join(ins) + f"concat=n={len(ins) + 1}:v=0:a=1,aresample=44100,loudnorm=I=-16:TP=-1.5:LRA=9[out]")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(SRC), '-filter_complex', ';'.join(fl), '-map', '[out]', '-ac', '2', '-ar', '44100', str(ROOT / 'assets/audio/vo.wav')], check=True)
json.dump({'tempo': tempo, 'peta': peta}, open(ROOT / 'audio/vo_peta.json', 'w'), indent=1)
print('tempo', tempo, '· potongan', len(peta), '· akhir bicara', peta[-1]['baru'][1])
for i, p in enumerate(peta): print(i, p['asli'], '->', p['baru'])
