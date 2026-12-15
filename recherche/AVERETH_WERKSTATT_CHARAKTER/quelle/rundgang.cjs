// A controlled recording of the local page. Step its JS timeline and Web Animations together.
const fs=require('node:fs');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const assert=require('node:assert/strict');

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
 const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','25','-i','-',
    '-an','-vcodec','libx264','-preset','veryfast','-threads','3','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart','Rundgang.mp4'],
    {stdio:['pipe','ignore','inherit']});
 const done=once(ff,'close');
 try{
    const page=await browser.newPage({viewport:{width:1440,height:920},reducedMotion:'no-preference'});
    page.setDefaultTimeout(7500);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',r=>r.request().url()==='https://atelier.test/'?
        r.fulfill({contentType:'text/html',body:fs.readFileSync('Avereth.html')}):r.abort());
    await page.clock.install({time:new Date('2026-12-15T12:00:00Z')});
    await page.clock.pauseAt(new Date('2026-12-15T12:01:00Z'));
    await page.goto('https://atelier.test/');
    await page.evaluate(()=>document.fonts.ready);
    const click=a=>page.locator('[data-a="'+a+'"]:visible').last().evaluate(b=>b.click());
    const set=v=>page.selectOption('[data-select=state]',v);
    async function scene(n,label){
        console.log(label,n);
        await page.evaluate(()=>{
            for(const a of document.getAnimations()){
                if(!a.frozen){
                    a.pause();a.currentTime=0;a.frozen=true;
                }
            }
        });
        for(let i=0;i<n;i++){
            await page.clock.runFor(40);
            await page.evaluate(()=>document.getAnimations().forEach(a=>a.currentTime+=40));
            const jpg=await page.screenshot({type:'jpeg',quality:94});
            if(!ff.stdin.write(jpg))await once(ff.stdin,'drain');
        }
    }
    await set('u61');await scene(38,'Nach dem Sieg');
    await click('inc:INT');await click('inc:WIL');await scene(48,'Punkteprobe');
    await click('tab:2');await click('item:4');await click('wear');await scene(33,'Stab');
    await click('wear');await scene(40,'Axt');
    await click('check');await scene(71,'Wechsel');
    await click('skill:2');await click('design:1');await scene(94,'Arcane Wave');
    await set('labor');await click('tab:0');await click('design:0');await scene(39,'Testfigur');
    await click('zodiac');await click('axis:INT');await scene(57,'Verstand');
    await click('axis:WIL');await scene(44,'Wille');
    await click('skill:7');await click('design:2');await scene(88,'Storm Shell');
    assert.deepEqual(errors,[]);
 }finally{
    ff.stdin.end();await browser.close();assert.equal((await done)[0],0);
 }
})();
