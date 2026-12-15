// Count complete entries in the initial viewport, including clipping by scrolling ancestors.
const {chromium}=require('playwright');
const {createServer}=require('node:http');
const {readFileSync}=require('node:fs');
const assert=require('node:assert/strict');

(async()=>{
    const bytes=readFileSync('Avereth.html');
    const server=createServer((req,res)=>{
        if(req.url!=='/')return res.writeHead(204).end();
        res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(bytes);
    });
    const browser=await chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
    try{
        await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
        const page=await browser.newPage({viewport:{width:1440,height:920}});
        page.setDefaultTimeout(5000);
        const errors=[],url='http://127.0.0.1:'+server.address().port+'/';
        page.on('pageerror',e=>errors.push(e.message));
        page.on('request',req=>{if(req.url()!==url)errors.push(req.url())});
        await page.goto(url);
        await page.waitForSelector('.avs-rig');await page.evaluate(()=>document.fonts.ready);
        const click=a=>page.locator('[data-a="'+a+'"]:visible').first().click();
        await click('tab:2');
        for(const [width,height] of [[1440,920],[1366,768]]){
            await page.setViewportSize({width,height});
            for(let d=0;d<3;d++){
                await click('design:'+d);
                await page.evaluate(()=>document.fonts.ready);
                const result=await page.evaluate(()=>{
                    const visible=[...document.querySelectorAll('.item')].filter(el=>{
                        const b=el.getBoundingClientRect();
                        if(b.top<0||b.bottom>innerHeight||b.left<0||b.right>innerWidth)return false;
                        for(let parent=el.parentElement;parent;parent=parent.parentElement){
                            if(getComputedStyle(parent).overflowY==='visible')continue;
                            const r=parent.getBoundingClientRect();
                            if(b.top<r.top||b.bottom>r.bottom)return false;
                        }
                        return true;
                    });
                    return [document.querySelector('.designs [aria-pressed=true]').textContent,
                        document.querySelectorAll('.item').length,visible.length];
                });
                assert.equal(result[1],98);assert.ok(result[2]>0);
                console.log(width,height,...result);
            }
        }
        await page.selectOption('[data-select=state]','u61');
        await click('item:4');await click('check');
        assert.match(await page.locator('dialog').innerText(),/Wood-axe/);
        assert.equal(await page.locator('dialog .mirror .avs-rig').count(),2);
        assert.deepEqual(errors,[]);
    }finally{server.close();await browser.close()}
})();
