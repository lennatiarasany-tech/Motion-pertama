// render cuplikan.html -> cuplikan-aplikasi.mp4 (tanpa suara)
const {chromium}=require('playwright'),{spawn}=require('child_process');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/cuplikan.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-movflags','+faststart',__dirname+'/cuplikan-aplikasi.mp4'],{stdio:['pipe','inherit','inherit']});
const S=1.2,N=Math.floor(15.2/S*30);for(let i=0;i<N;i++){await p.evaluate(t=>seek(t),i/30*S);const j=await p.screenshot({type:'jpeg',quality:95});if(!f.stdin.write(j))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r));await b.close()})();
