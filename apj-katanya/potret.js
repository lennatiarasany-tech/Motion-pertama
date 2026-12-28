// node potret.js nama=detik ... -> PNG 1080x1920 di folder cek/
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERROR',e.message));
await p.goto('file://'+path.join(__dirname,'index.html')+'?v='+(process.env.V||'A'));await p.waitForFunction('window.siap');
for(const a of process.argv.slice(2)){const[n,t]=a.split('=');const u=await p.evaluate(t=>{gambar(t);return cv.toDataURL('image/png')},+t);fs.writeFileSync(path.join(__dirname,'cek',(process.env.V||'A')+'-'+n+'.png'),Buffer.from(u.split(',')[1],'base64'))}await b.close()})();
