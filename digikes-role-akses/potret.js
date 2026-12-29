// potret tiap adegan storyboard.html -> storyboard/*.png
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/storyboard.html');await p.evaluate(()=>document.fonts.ready);await p.addStyleTag({content:'.bunga{display:none}'});
for(const e of await p.$$('.f')){const id=await e.getAttribute('id');await e.screenshot({path:`${__dirname}/storyboard/adegan-${id.slice(1)}.png`})}await b.close()})();
