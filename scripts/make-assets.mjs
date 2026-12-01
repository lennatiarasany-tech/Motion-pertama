// Membuat aset placeholder di /public kalau belum ada:
//  - logo-apotek-digital.png, logo-digikes.png (ganti dengan logo asli!)
//  - sfx/whoosh.mp3, pop.mp3, ding.mp3, click.mp3, typing.mp3 (disintesis dengan ffmpeg)
// Jalankan: npm run assets
import fs from 'fs';
import path from 'path';
import {execFileSync} from 'child_process';

const pub = path.resolve('public');
fs.mkdirSync(path.join(pub, 'sfx'), {recursive: true});

const logos = {
  'logo-apotek-digital.png': {color: '#3BA94B', name: 'Apotek Digital', mark: 'cross'},
  'logo-digikes.png': {color: '#2B59D9', name: 'Digikes', mark: 'd'},
};

const font = fs.readFileSync('public/fonts/poppins-latin-700-normal.woff2').toString('base64');

const html = ({color, name, mark}) => `<!doctype html><html><head><style>
@font-face{font-family:P;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:700}
html,body{margin:0;background:transparent}
.w{display:inline-flex;align-items:center;gap:22px;padding:10px 14px;font-family:P;font-weight:700;font-size:96px;color:#1E1E2F}
.m{width:150px;height:150px;border-radius:40px;background:${color};display:flex;align-items:center;justify-content:center}
</style></head><body><div class="w" id="logo"><div class="m">${
  mark === 'cross'
    ? `<svg width="96" height="96" viewBox="0 0 24 24"><path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" fill="#fff"/></svg>`
    : `<svg width="96" height="96" viewBox="0 0 24 24"><path d="M5 3h7a9 9 0 010 18H5z" fill="#fff"/><path d="M9 8v8M5 12h8" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/></svg>`
}</div><span>${name}</span></div></body></html>`;

const missingLogos = Object.keys(logos).filter((f) => !fs.existsSync(path.join(pub, f)));
if (missingLogos.length) {
  const {createRequire} = await import('module');
  const {chromium} = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({deviceScaleFactor: 2});
  for (const f of missingLogos) {
    await page.setContent(html(logos[f]));
    await page.locator('#logo').screenshot({path: path.join(pub, f), omitBackground: true});
    console.log('dibuat', f);
  }
  await browser.close();
}

const sfx = {
  // desis udara: pink noise, low-pass, naik lalu turun
  whoosh: ['-f', 'lavfi', '-i', 'anoisesrc=d=0.55:c=pink:a=0.6', '-af', 'highpass=f=300,lowpass=f=3200,afade=t=in:d=0.28:curve=exp,afade=t=out:st=0.28:d=0.27,volume=1.4'],
  // pop: nada turun cepat
  pop: ['-f', 'lavfi', '-i', "aevalsrc='0.8*sin(2*PI*(380*t+900*(1-exp(-t*40))/40))*exp(-t*28)':d=0.18"],
  // ding: lonceng kecil
  ding: ['-f', 'lavfi', '-i', "aevalsrc='0.45*(sin(2*PI*1318*t)+0.5*sin(2*PI*2636*t)+0.25*sin(2*PI*1976*t))*exp(-t*5)':d=1.1"],
  // klik mouse
  click: ['-f', 'lavfi', '-i', "aevalsrc='(random(0)*2-1)*(if(lt(t,0.012),1,0)+if(between(t,0.05,0.06),0.6,0))':d=0.12", '-af', 'highpass=f=1800,lowpass=f=7000'],
  // ketikan keyboard: klik acak berulang 2 detik
  typing: ['-f', 'lavfi', '-i', "aevalsrc='(random(0)*2-1)*0.8*if(lt(mod(t+0.013*sin(t*37),0.085),0.012),1,0)*(0.6+0.4*sin(t*23)^2)':d=2", '-af', 'highpass=f=1500,lowpass=f=6500'],
};
for (const [name, args] of Object.entries(sfx)) {
  const out = path.join(pub, 'sfx', `${name}.mp3`);
  if (fs.existsSync(out)) continue;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args, '-ar', '44100', '-ac', '2', '-b:a', '128k', out]);
  console.log('dibuat', `sfx/${name}.mp3`);
}
