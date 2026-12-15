const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');

(async()=>{
 const b=await chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
 try{
    const page=await b.newPage({viewport:{width:1440,height:920}});
    const errors=[];
    page.setDefaultTimeout(7500);
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',r=>r.request().url()==='https://atelier.test/'?
        r.fulfill({contentType:'text/html',body:fs.readFileSync('Avereth.html')}):r.abort());
    await page.goto('https://atelier.test/');
    await page.waitForSelector('.avs-rig');await page.evaluate(()=>document.fonts.ready);
    const click=a=>page.locator('[data-a="'+a+'"]:visible').first().click();
    const select=(a,v)=>page.selectOption('[data-select="'+a+'"]',v);
    const capture=async (name,wait=170)=>{
        await page.waitForTimeout(wait);
        await page.screenshot({path:'bilder/'+name+'.jpg',quality:92,fullPage:true});
        console.log(name);
    };
    fs.mkdirSync('bilder',{recursive:true});
    await capture('Sternensaal');
    await click('zodiac');await capture('Sternbild');await page.keyboard.press('Escape');
    await click('design:1');await capture('Reisebuch');
    await click('design:2');await capture('Feldlager');
    await click('tab:2');await page.setViewportSize({width:1366,height:768});await capture('Liste');
    await page.setViewportSize({width:1440,height:920});await click('item:3');await click('check');
    await capture('Spiegel');await page.keyboard.press('Escape');
    await click('design:0');await click('item:1');await capture('Gepaeck');
    await click('tab:1');await click('design:1');await click('skill:1');
    await page.waitForFunction(()=>document.querySelector('.actor').getAnimations({subtree:true})[0]?.currentTime>=1730);
    await click('motion');await capture('Welle');await click('motion');
    await click('tab:3');await select('state','m83');await capture('Wahl');
    await click('time:m89');await capture('Historie');
    await select('state','u61');await click('tab:2');await click('item:4');
    for(let i=0;i<3;i++){await click('design:'+i);await capture('Axt-'+i)}
    await click('check');await capture('Rohkraft');await page.keyboard.press('Escape');
    await click('tab:0');await click('design:0');await click('inc:INT');await click('inc:WIL');await capture('Punkte');
    await page.setViewportSize({width:390,height:844});await click('tab:2');await capture('Schmal');
    assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
