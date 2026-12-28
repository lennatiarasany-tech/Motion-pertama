// node render.js bagian jumlahBagian folder -> potongan mp4 tanpa suara
const {chromium}=require('playwright'),{spawn}=require('child_process'),path=require('path');
(async()=>{const[i,n,dir]=[+process.argv[2],+process.argv[3],process.argv[4]];const b=await chromium.launch(),p=await b.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));await p.waitForFunction('window.siap');const tot=Math.round(await p.evaluate('DUR')*30),a=Math.floor(tot*i/n),z=Math.floor(tot*(i+1)/n);
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','1',path.join(dir,`b${i}.mp4`)],{stdio:['pipe','inherit','inherit']});
for(let k=a;k<z;k++){const u=await p.evaluate(t=>{gambar(t);return cv.toDataURL('image/jpeg',.95)},k/30);if(!f.stdin.write(Buffer.from(u.slice(23),'base64')))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r));await b.close();console.log(i,z-a,'frame',err)})();
