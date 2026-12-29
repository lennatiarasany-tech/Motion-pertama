// node render.js            -> render penuh (4 proses paralel) ke role-akses-tanpa-suara.mp4
// node render.js cek 1,2,3  -> lembar cek
const {chromium}=require('playwright'),{spawn,spawnSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const D=__dirname,FPS=30,N=4,a=process.argv;
const buka=async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+D+'/video.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);return[b,p]};
(async()=>{const T=fs.mkdtempSync(path.join(os.tmpdir(),'vid-'));
if(a[2]=='cek'){const ts=a[3].split(',').map(Number),[b,p]=await buka();for(let i=0;i<ts.length;i++){await p.evaluate(t=>seek(t),ts[i]);await p.screenshot({path:`${T}/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:85})}await b.close();spawnSync('ffmpeg',['-v','error','-y','-i',T+'/%03d.jpg','-vf',`scale=330:-1,tile=8x${Math.ceil(ts.length/8)}`,'-frames:v','1',a[4]]);return}
const [b0,p0]=await buka(),F=Math.round(await p0.evaluate(()=>DUR)*FPS);await b0.close();
await Promise.all([...Array(N).keys()].map(async n=>{const [b,p]=await buka(),s=Math.floor(F*n/N),e=Math.floor(F*(n+1)/N);const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','medium',`${T}/${n}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=s;i<e;i++){await p.evaluate(t=>seek(t),i/FPS);if(!f.stdin.write(await p.screenshot({type:'jpeg',quality:95})))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r));await b.close()}));
fs.writeFileSync(T+'/l.txt',[...Array(N).keys()].map(n=>`file '${T}/${n}.mp4'`).join('\n'));spawnSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',T+'/l.txt','-c','copy','-movflags','+faststart',D+'/role-akses-tanpa-suara.mp4'],{stdio:'inherit'});fs.rmSync(T,{recursive:true})})();
