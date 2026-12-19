// Browser exercise and optional recording. Serve just the one artifact,
// no adjacent project files or network requests allowed.
import {testBrowser} from '../../tests/helpers/browser.js';
import {writeFileSync as write,readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {createServer} from 'node:http';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const dir=resolve(process.argv[2]);
const html=read(join(dir,'Sichtung.html'));
const http=createServer((req,res)=>res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'}).end(html));
await new Promise(r=>http.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+http.address().port+'/Sichtung.html';
const browser=await testBrowser(),page=await browser.newPage({viewport:{width:1360,height:860}});
const errors=[];
page.on('pageerror',e=>errors.push(e.message)).on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200));});
await page.route('**/*',r=>{if(r.request().url()===url)return r.continue();errors.push(r.request().url().slice(0,80));return r.abort();});
async function shot(name){
    await page.waitForTimeout(100);
    await page.screenshot({path:join(dir,name+'.jpg'),quality:92,fullPage:true});
}
try{
    await page.goto(url);
    await page.evaluate(()=>bench.run(false));
    const stats=await page.evaluate(async()=>{
        const yieldFrame=()=>new Promise(r=>requestAnimationFrame(r));
        const {After,library,changeTab,seek}=bench;
        const pick=(k,v)=>{const s=document.getElementById(k);s.value=v;s.onchange();};
        const screen=document.getElementById('screen');
        const valid=(n)=>{
            const svgs=screen.querySelectorAll('svg.avs-rig');
            if(svgs.length!==n)throw Error('Missing rig '+n+' vs '+svgs.length);
            for(const f of svgs){
                const box=f.getBBox();
                if(!(box.width>15&&box.height>12&&box.width<700&&box.height<700)||f.querySelector('image')||/NaN|undefined|Infinity/.test(f.innerHTML))
                    throw Error('Invalid geometry '+f.dataset.rig);
            }
        };
        let ranks=0,strokes=0;
        for(let i=0;i<library.animals.length;i++){
            pick('animal',i);seek(.4);valid(3);
            const svg=[...screen.querySelectorAll('svg.avs-rig')];
            if(svg.map(f=>f.dataset.grade||'-').join()!=='-,elite,boss')throw Error('Grades '+i);
            if(!svg.every(f=>f.getAnimations({subtree:true}).length))throw Error('Idle '+i);
            ranks+=3;
            if(i%8===7)await yieldFrame();
        }
        changeTab('actors');
        const actors=document.getElementById('actor').length;
        for(let i=0;i<actors;i++){pick('actor',i);seek(.6);valid(1);}
        changeTab('skills');
        let skills=0;
        for(let i=0;i<library.cases.length;i++){
            const item=library.cases[i],score=After.battleScore(item.result);
            pick('skill',i);
            const total=score.reduce((n,b)=>n+b.duration,0);
            let start=0;
            for(const b of score){
                for(const time of [b.recipe.windup*.45,b.recipe.windup,(b.recipe.windup+b.contact)/2,b.contact+16,b.contact+233]){
                    seek((start+time)/total);valid(item.result.cast.length);
                }
                strokes+=b.hits.length;
                start+=b.duration;
            }
            skills++;await yieldFrame();
        }
        pick('skill',library.cases.findIndex(x=>x.id==='mage.arcane_wave'));
        pick('count',10);pick('grade','mixed');seek(.55);valid(11);
        pick('count',1);pick('mode','both');
        for(let i=0;i<library.cases.length;i++){pick('skill',i);seek(.42);seek(.73);seek(.21);await yieldFrame();}
        for(const tab of ['cast','actors','skills']){
            changeTab(tab);pick('mode','pair');seek(.5);
            if(screen.children.length!==2)throw Error('Missing second study');
        }
        return {ranks,actors,skills,strokes,mixed:11,split:library.cases.length,pairs:3};
    });
    const set=async({tab='skills',skill='mage.forked_ember',species='storm griffin',mode='new',grade,move='idle',count=1,actor=0,place='forest-night',t=.24})=>{
        await page.evaluate(({tab,skill,species,mode,grade,move,count,actor,place,t})=>{
            const {changeTab,library,seek,render}=bench;
            changeTab(tab);
            const id=library.cases.findIndex(x=>x.id===skill||x.name===skill);
            const index=library.animals.findIndex(a=>a.species===species);
            const vals={mode,place,count,animal:index,move,actor:tab==='actors'?actor:'',grade:grade||(tab==='cast'?'all':'boss')};
            if(tab==='skills')vals.skill=id;
            for(const [k,v] of Object.entries(vals))document.getElementById(k).value=v;
            document.getElementById('skill').onchange();
            seek(t);
        },{tab,skill,species,mode,grade,move,count,actor,place,t});
    };
    await set({tab:'cast'});await shot('Greif');
    await set({skill:'mage.forked_ember',t:.23});await shot('Funkenflug');
    await set({skill:'ranger.power_shot',species:'spring bear',place:'quarry',t:.30,mode:'both'});await shot('Bogen');
    await set({skill:'mage.arcane_wave',grade:'mixed',count:6,place:'crypt',t:.42});await shot('Gruppe');
    const framing=await page.evaluate(()=>{
        const rects=selector=>Array.from(document.querySelectorAll('#screen '+selector),x=>x.getBoundingClientRect());
        const labels=rects('.ac-vitals'),bodies=rects('.ac-facing');
        const overlap=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
        return {labels:labels.length,overlap:labels.some((a,i)=>labels.slice(i+1).some(b=>overlap(a,b))||
            bodies.some(b=>overlap(a,b)))};
    });
    assert.deepEqual(framing,{labels:7,overlap:false});
    async function checkBook(){
        await set({tab:'actors',actor:2,place:'street',move:'ward',t:.33});
        const visible=await page.evaluate(()=>{
            const view=document.querySelector('#screen .view').getBoundingClientRect();
            const rig=document.querySelector('#screen .portrait svg.avs-rig');
            if(document.querySelector('#zoom').valueAsNumber!==1)return false;
            for(const t of [0,.33,.6,.92]){
                bench.seek(t);
                const box=rig.getBBox(),m=rig.getScreenCTM();
                if(box.x*m.a+m.e<view.left||(box.x+box.width)*m.a+m.e>view.right||
                    box.y*m.d+m.f<view.top||(box.y+box.height)*m.d+m.f>view.bottom)return false;
            }
            bench.seek(.33);
            return true;
        });
        assert.ok(visible,'Waybinder at normal zoom');
    }
    await checkBook();await shot('Runenbuch');
    for(const width of [720,390]){
        await page.setViewportSize({width,height:820});
        await checkBook();
        await set({skill:'rogue.reedline_shot',species:'vault ray',mode:'both',t:.26});
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
        assert.equal(overflow,0,'page width '+width);
    }
    await page.selectOption('#speed','.25');await page.click('#again');await page.waitForTimeout(350);
    assert.ok(Number(await page.inputValue('#time'))>0);
    await page.click('#play');
    assert.deepEqual(errors,[]);
    const check={browser:browser.version(),...stats,framing,bookAt1x:true,widths:[1360,720,390],errors};
    console.log(check);write(join(dir,'Browser.json'),JSON.stringify(check,null,2)+'\n');
    if(process.argv.includes('--record')){
        await page.setViewportSize({width:1280,height:800});
        await page.addStyleTag({content:'header,aside,.legend,.play,#hint{display:none!important}.layout{display:block}main{padding:0;width:100%}.viewer{border:none}#screen{height:720px;border:none}'});
        const shot=page.locator('#screen');
        for(const [name,scenes] of [
            ['Kampf',[{skill:'Twin Shot · Frost',species:'rime tusker'},{skill:'mage.forked_ember',species:'goblin chief',place:'crypt'},{skill:'warrior.wake_cut',species:'armoured skeleton',place:'quarry'}]],
            ['Figuren',['storm griffin','vault ray','bell spirit','spring bear'].map((species,i)=>({tab:'cast',species,move:i%2?'run':'attack'}))]
        ]){
            const frames=[];
            for(const spec of scenes){
                await set(spec);await page.waitForTimeout(110);
                const n=spec.tab?39:spec.skill==='warrior.wake_cut'?56:98;
                for(let i=0;i<n;i++){
                    await page.evaluate(t=>bench.seek(t),i/n);
                    frames.push(await shot.screenshot({type:'jpeg',quality:92}));
                }
            }
            execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','20','-vcodec','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',join(dir,name+'.mp4')],{input:Buffer.concat(frames)});
        }
        assert.deepEqual(errors,[]);
    }
}finally{await browser.close();http.close();}
