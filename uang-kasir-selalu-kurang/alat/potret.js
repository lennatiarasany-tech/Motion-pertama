// Potret beberapa detik ke PNG + lembar kontak.  node alat/potret.js <keluar-folder> 15.5,19.5,...
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const out = process.argv[2], ts = process.argv[3].split(',').map(Number);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html') + '?render=1');
  await p.waitForFunction(() => window.READY).catch(()=>{});
  await p.evaluate(() => window.READY);
  for (const t of ts) {
    const d = await p.evaluate(t => { drawAt(t); return document.getElementById('c').toDataURL('image/png'); }, t);
    const f = path.join(out, `t${String(t.toFixed(2)).padStart(6, '0')}.png`);
    fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); console.log(f);
  }
  if (errs.length) console.log('ERROR JS:\n' + errs.join('\n'));
  await b.close();
})();
