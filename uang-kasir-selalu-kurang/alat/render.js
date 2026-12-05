// Render MP4: node alat/render.js [keluar.mp4] [sampai_detik]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
(async () => {
  const root = path.resolve(__dirname, '..');
  const out = path.resolve(root, process.argv[2] || 'uang-kasir-selalu-kurang.mp4');
  const FPS = 30;
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + path.join(root, 'index.html') + '?render=1');
  await p.evaluate(() => window.READY);
  const dur = Math.min(await p.evaluate(() => DUR), parseFloat(process.argv[3] || '1e9'));
  const n = Math.round(dur * FPS);
  const tmp = out.replace(/\.mp4$/, '.video.mp4');
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const d = await p.evaluate(t => { drawAt(t); return document.getElementById('c').toDataURL('image/jpeg', .95); }, i / FPS);
    const buf = Buffer.from(d.slice(d.indexOf(',') + 1), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log(`frame ${i}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)} dtk`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  const audio = path.join(root, 'assets/audio/campur.wav');
  await new Promise(r => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp, '-i', audio, '-t', String(dur), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', out], { stdio: 'inherit' }).on('close', r));
  fs.unlinkSync(tmp);
  console.log('selesai:', out, errs.length ? '\nERROR JS:\n' + errs.join('\n') : '(tanpa error JS)');
})();
