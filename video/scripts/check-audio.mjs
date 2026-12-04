// Mengecek file audio di public/ lalu menulis src/generated/audio.ts.
// Kalau file belum ada, video tetap dirender tanpa audio (tidak error).
import fs from 'node:fs';
const has = (p) => fs.existsSync(new URL('../public/' + p, import.meta.url));
const out = {
  music: has('music.mp3'),
  vo: has('vo.mp3'),
  whoosh: has('sfx/whoosh.mp3'),
  pop: has('sfx/pop.mp3'),
  ding: has('sfx/ding.mp3'),
};
fs.writeFileSync(new URL('../src/generated/audio.ts', import.meta.url),
  '// File ini dibuat otomatis oleh scripts/check-audio.mjs\nexport const AUDIO = ' + JSON.stringify(out, null, 2) + ' as const;\n');
console.log('Audio tersedia:', out);
