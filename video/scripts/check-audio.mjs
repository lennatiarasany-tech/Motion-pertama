// Mengecek file audio di public/ lalu menulis src/generated/audio.ts.
// Kalau file belum ada, video tetap dirender tanpa audio (tidak error).
import fs from 'node:fs';
const has = (p) => fs.existsSync(new URL('../public/' + p, import.meta.url));
const out = {
  music: has('music.mp3'),
  vo: has('vo.mp3'),
  // efek suara: semua file .mp3 di public/sfx/
  sfx: fs.existsSync(new URL('../public/sfx', import.meta.url))
    ? fs.readdirSync(new URL('../public/sfx', import.meta.url)).filter((n) => n.endsWith('.mp3')).map((n) => n.replace('.mp3', ''))
    : [],
};
fs.writeFileSync(new URL('../src/generated/audio.ts', import.meta.url),
  '// File ini dibuat otomatis oleh scripts/check-audio.mjs\nexport const AUDIO = ' + JSON.stringify(out, null, 2) + ' as const;\n');
console.log('Audio tersedia:', out);
