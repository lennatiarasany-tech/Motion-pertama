// ambil.js <proyek> <keluaran> t1,t2,...
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,p,out,ts]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
pg.on('pageerror',e=>console.log('ERR',e.message));await pg.route('**/*',r=>{const u=r.request().url();if(u.includes('gsap'))return r.fulfill({path:__dirname+'/npm/node_modules/gsap/dist/gsap.min.js',contentType:'text/javascript'});return u.startsWith('file:')?r.continue():r.abort()});
await pg.goto('file://'+p+'/index.html?clean=1');await pg.waitForFunction('window.MF&&MF.ready');let i=0;for(const t of ts.split(',')){await pg.evaluate(t=>MF.seek(t),+t);await pg.screenshot({path:`${out}/${String(i++).padStart(2,'0')}.jpg`,type:'jpeg',quality:85})}
console.log(await pg.evaluate('JSON.stringify([MF.DURATION,__errs])'));await b.close()})()
